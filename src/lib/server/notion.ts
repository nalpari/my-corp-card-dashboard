import { Client } from '@notionhq/client';
import { NOTION_API_KEY, NOTION_DATABASE_ID } from '$env/static/private';
import type { NotionTransaction, Transaction } from '$lib/types/transaction';
import { transactionCache } from './cache';

interface NotionPage {
	id: string;
	properties: {
		날짜?: { date?: { start?: string } };
		내용?: { title?: Array<{ text?: { content?: string } }> };
		금액?: { number?: number };
		항목?: { select?: { name?: string } };
		비고?: { rich_text?: Array<{ text?: { content?: string } }> };
		지출월?: { rich_text?: Array<{ text?: { content?: string } }> };
		[key: string]: unknown;
	};
	[key: string]: unknown;
}

let notionClient: Client | null = null;

function getNotionClient(): Client {
	if (!notionClient) {
		if (!NOTION_API_KEY) {
			throw new Error('NOTION_API_KEY is not configured');
		}
		notionClient = new Client({
			auth: NOTION_API_KEY
		});
	}
	return notionClient;
}

export function transformNotionToTransaction(notionItem: NotionPage): Transaction {
	return {
		id: notionItem.id,
		date: notionItem.properties.날짜?.date?.start || new Date().toISOString(),
		merchant: notionItem.properties.내용?.title?.[0]?.text?.content || '알 수 없음',
		amount: notionItem.properties.금액?.number || 0,
		category: notionItem.properties.항목?.select?.name || '미분류',
		description: notionItem.properties.비고?.rich_text?.[0]?.text?.content,
		status: notionItem.properties.지출월?.rich_text?.[0]?.text?.content
	};
}

export async function getTransactions(filters?: {
	startDate?: string;
	endDate?: string;
	category?: string;
}): Promise<Transaction[]> {
	// 캐시 확인
	const cached = transactionCache.get(filters);
	if (cached) {
		return cached;
	}

	try {
		const notion = getNotionClient();

		if (!NOTION_DATABASE_ID) {
			throw new Error('NOTION_DATABASE_ID is not configured');
		}

		const filterConditions: Array<Record<string, unknown>> = [];

		if (filters?.startDate) {
			filterConditions.push({
				property: '날짜',
				date: {
					on_or_after: filters.startDate
				}
			});
		}

		if (filters?.endDate) {
			filterConditions.push({
				property: '날짜',
				date: {
					on_or_before: filters.endDate
				}
			});
		}

		if (filters?.category) {
			filterConditions.push({
				property: '항목',
				select: {
					equals: filters.category
				}
			});
		}

		const filter =
			filterConditions.length > 0
				? filterConditions.length === 1
					? filterConditions[0]
					: { and: filterConditions }
				: undefined;

		const response = await notion.databases.query({
			database_id: NOTION_DATABASE_ID,
			filter: filter as any,
			sorts: [
				{
					property: '날짜',
					direction: 'descending'
				}
			]
		});

		const transactions = response.results.map((item) =>
			transformNotionToTransaction(item as NotionPage)
		);

		// 캐시에 저장
		transactionCache.set(transactions, filters);

		return transactions;
	} catch (error) {
		console.error('Error fetching transactions from Notion:', error);
		throw error;
	}
}

export async function getCategories(): Promise<string[]> {
	try {
		const transactions = await getTransactions();
		const categories = new Set<string>();

		transactions.forEach((transaction) => {
			if (transaction.category) {
				categories.add(transaction.category);
			}
		});

		return Array.from(categories).sort();
	} catch (error) {
		console.error('Error fetching categories:', error);
		return [];
	}
}
