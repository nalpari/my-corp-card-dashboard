import type { Transaction } from '$lib/types/transaction';
import { formatCurrency } from './dataProcessor';

export function generateCSV(transactions: Transaction[]): string {
	// BOM 추가 (Excel에서 한글 깨짐 방지)
	const BOM = '\uFEFF';

	// CSV 헤더
	const headers = ['날짜', '거래처', '금액', '카테고리', '설명', '지출월'];

	// CSV 데이터 생성
	const rows = transactions.map((transaction) => {
		return [
			transaction.date,
			transaction.merchant,
			transaction.amount.toString(),
			transaction.category,
			transaction.description || '',
			transaction.status || ''
		]
			.map((field) => {
				// 필드에 쉼표, 큰따옴표, 줄바꿈이 있으면 큰따옴표로 감싸기
				if (field.includes(',') || field.includes('"') || field.includes('\n')) {
					return `"${field.replace(/"/g, '""')}"`;
				}
				return field;
			})
			.join(',');
	});

	// BOM + 헤더 + 데이터 결합
	return BOM + headers.join(',') + '\n' + rows.join('\n');
}

export function downloadCSV(transactions: Transaction[], filename?: string) {
	const csv = generateCSV(transactions);
	const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
	const url = URL.createObjectURL(blob);

	const a = document.createElement('a');
	a.href = url;
	a.download = filename || `법인카드_거래내역_${new Date().toISOString().slice(0, 10)}.csv`;
	document.body.appendChild(a);
	a.click();
	document.body.removeChild(a);
	URL.revokeObjectURL(url);
}

export function generateTransactionSummary(transactions: Transaction[]): string {
	const totalAmount = transactions.reduce((sum, t) => sum + t.amount, 0);
	const categoryTotals = new Map<string, number>();

	transactions.forEach((t) => {
		const current = categoryTotals.get(t.category) || 0;
		categoryTotals.set(t.category, current + t.amount);
	});

	let summary = `📊 거래 내역 요약\n`;
	summary += `==================\n\n`;
	summary += `총 거래 건수: ${transactions.length}건\n`;
	summary += `총 지출액: ${formatCurrency(totalAmount)}\n\n`;
	summary += `카테고리별 지출:\n`;

	Array.from(categoryTotals.entries())
		.sort((a, b) => b[1] - a[1])
		.forEach(([category, amount]) => {
			const percentage = ((amount / totalAmount) * 100).toFixed(1);
			summary += `  • ${category}: ${formatCurrency(amount)} (${percentage}%)\n`;
		});

	return summary;
}
