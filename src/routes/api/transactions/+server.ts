import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { getTransactions } from '$lib/server/notion';

export const GET: RequestHandler = async ({ url }) => {
	try {
		const startDate = url.searchParams.get('startDate') || undefined;
		const endDate = url.searchParams.get('endDate') || undefined;
		const category = url.searchParams.get('category') || undefined;

		const transactions = await getTransactions({
			startDate,
			endDate,
			category
		});

		return json({
			success: true,
			data: transactions,
			count: transactions.length
		});
	} catch (error) {
		console.error('Error in transactions API:', error);

		return json(
			{
				success: false,
				error: error instanceof Error ? error.message : 'Failed to fetch transactions',
				data: []
			},
			{ status: 500 }
		);
	}
};
