import type { PageServerLoad } from './$types';
import { getTransactions, getCategories } from '$lib/server/notion';
import {
	groupByCategory,
	calculateMonthlyTrend,
	calculateTotal,
	calculateAverage,
	getTopCategories
} from '$lib/utils/dataProcessor';
import type { DashboardData } from '$lib/types/transaction';

export const load: PageServerLoad = async ({ url }) => {
	try {
		// URL 파라미터에서 필터 가져오기
		const startDate = url.searchParams.get('startDate') || undefined;
		const endDate = url.searchParams.get('endDate') || undefined;
		const category = url.searchParams.get('category') || undefined;
		
		const [transactions, categories] = await Promise.all([
			getTransactions({ startDate, endDate, category }),
			getCategories()
		]);

		const categoryBreakdown = groupByCategory(transactions);
		const monthlyTrend = calculateMonthlyTrend(transactions);
		const totalAmount = calculateTotal(transactions);
		const transactionCount = transactions.length;
		const averageTransaction = calculateAverage(transactions);
		const topCategories = getTopCategories(categoryBreakdown);

		const dashboardData: DashboardData = {
			categoryBreakdown,
			monthlyTrend,
			totalAmount,
			transactionCount,
			averageTransaction,
			topCategories
		};

		return {
			...dashboardData,
			categories,
			transactions, // Include for CSV export
			error: null
		};
	} catch (error) {
		console.error('Error loading dashboard data:', error);

		const emptyData: DashboardData = {
			categoryBreakdown: {},
			monthlyTrend: [],
			totalAmount: 0,
			transactionCount: 0,
			averageTransaction: 0,
			topCategories: []
		};

		return {
			...emptyData,
			categories: [],
			transactions: [],
			error: error instanceof Error ? error.message : 'Failed to load dashboard data'
		};
	}
};
