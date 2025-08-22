import type { Transaction, CategoryGroup, MonthlyTrend } from '$lib/types/transaction';
import { format, parseISO, startOfMonth } from 'date-fns';
import { ko } from 'date-fns/locale';

export function groupByCategory(transactions: Transaction[]): CategoryGroup {
	const groups = transactions.reduce((acc, transaction) => {
		const category = transaction.category || '미분류';

		if (!acc[category]) {
			acc[category] = {
				total: 0,
				count: 0,
				transactions: []
			};
		}

		acc[category].total += transaction.amount;
		acc[category].count += 1;
		acc[category].transactions.push(transaction);

		return acc;
	}, {} as CategoryGroup);

	const totalAmount = Object.values(groups).reduce((sum, group) => sum + group.total, 0);

	Object.keys(groups).forEach((category) => {
		groups[category].percentage =
			totalAmount > 0 ? (groups[category].total / totalAmount) * 100 : 0;
	});

	return groups;
}

export function calculateMonthlyTrend(transactions: Transaction[]): MonthlyTrend[] {
	const monthlyData = new Map<string, MonthlyTrend>();

	transactions.forEach((transaction) => {
		const date = parseISO(transaction.date);
		const monthKey = format(startOfMonth(date), 'yyyy-MM');
		const monthLabel = format(date, 'yyyy년 M월', { locale: ko });

		if (!monthlyData.has(monthKey)) {
			monthlyData.set(monthKey, {
				month: monthLabel,
				total: 0,
				count: 0,
				categories: {}
			});
		}

		const monthData = monthlyData.get(monthKey)!;
		monthData.total += transaction.amount;
		monthData.count += 1;

		const category = transaction.category || '미분류';
		if (!monthData.categories[category]) {
			monthData.categories[category] = 0;
		}
		monthData.categories[category] += transaction.amount;
	});

	return Array.from(monthlyData.entries())
		.sort(([a], [b]) => a.localeCompare(b))
		.map(([, data]) => data);
}

export function calculateTotal(transactions: Transaction[]): number {
	return transactions.reduce((sum, transaction) => sum + transaction.amount, 0);
}

export function calculateAverage(transactions: Transaction[]): number {
	if (transactions.length === 0) return 0;
	return calculateTotal(transactions) / transactions.length;
}

export function getTopCategories(
	categoryBreakdown: CategoryGroup,
	limit: number = 5
): Array<{ name: string; amount: number; percentage: number }> {
	return Object.entries(categoryBreakdown)
		.map(([name, data]) => ({
			name,
			amount: data.total,
			percentage: data.percentage || 0
		}))
		.sort((a, b) => b.amount - a.amount)
		.slice(0, limit);
}

export function formatCurrency(amount: number): string {
	return new Intl.NumberFormat('ko-KR', {
		style: 'currency',
		currency: 'KRW',
		maximumFractionDigits: 0
	}).format(amount);
}

export function formatNumber(num: number): string {
	return new Intl.NumberFormat('ko-KR').format(num);
}

export function generateChartColors(count: number): string[] {
	const baseColors = [
		'#FF6B6B', // Red
		'#4ECDC4', // Teal
		'#45B7D1', // Blue
		'#F7DC6F', // Yellow
		'#BB8FCE', // Purple
		'#52BE80', // Green
		'#F8B739', // Orange
		'#85C1E2', // Light Blue
		'#F1948A', // Pink
		'#73C6B6' // Mint
	];

	const colors: string[] = [];
	for (let i = 0; i < count; i++) {
		colors.push(baseColors[i % baseColors.length]);
	}

	return colors;
}

export function getDateRange(transactions: Transaction[]): { start: string; end: string } | null {
	if (transactions.length === 0) return null;

	const dates = transactions.map((t) => new Date(t.date));
	const minDate = new Date(Math.min(...dates.map((d) => d.getTime())));
	const maxDate = new Date(Math.max(...dates.map((d) => d.getTime())));

	return {
		start: format(minDate, 'yyyy-MM-dd'),
		end: format(maxDate, 'yyyy-MM-dd')
	};
}
