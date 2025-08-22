export interface NotionTransaction {
	id: string;
	properties: {
		거래일자: { date: { start: string } };
		거래처: { title: [{ text: { content: string } }] };
		금액: { number: number };
		카테고리: { select: { name: string } };
		설명?: { rich_text: [{ text: { content: string } }] };
		상태?: { select: { name: string } };
	};
}

export interface Transaction {
	id: string;
	date: string;
	merchant: string;
	amount: number;
	category: string;
	description?: string;
	status?: string;
}

export interface CategoryGroup {
	[category: string]: {
		total: number;
		count: number;
		percentage?: number;
		transactions: Transaction[];
	};
}

export interface MonthlyTrend {
	month: string;
	total: number;
	count: number;
	categories: {
		[category: string]: number;
	};
}

export interface DashboardData {
	categoryBreakdown: CategoryGroup;
	monthlyTrend: MonthlyTrend[];
	totalAmount: number;
	transactionCount: number;
	averageTransaction: number;
	topCategories: Array<{
		name: string;
		amount: number;
		percentage: number;
	}>;
}

export interface ChartData {
	labels: string[];
	datasets: Array<{
		label?: string;
		data: number[];
		backgroundColor?: string | string[];
		borderColor?: string | string[];
		borderWidth?: number;
	}>;
}
