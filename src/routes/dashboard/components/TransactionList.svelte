<script lang="ts">
	import type { Transaction } from '$lib/types/transaction';
	import { formatCurrency } from '$lib/utils/dataProcessor';
	import { format } from 'date-fns';
	import { ko } from 'date-fns/locale';

	export let transactions: Transaction[] = [];

	// 날짜 기준 오름차순 정렬 (오래된 것부터)
	$: sortedTransactions = [...transactions].sort((a, b) => 
		new Date(a.date).getTime() - new Date(b.date).getTime()
	);

	function formatDate(dateString: string): string {
		try {
			const date = new Date(dateString);
			return format(date, 'yyyy-MM-dd', { locale: ko });
		} catch {
			return dateString;
		}
	}

	function getCategoryBadgeClass(category: string): string {
		const categoryClasses: Record<string, string> = {
			'식비': 'badge-primary',
			'교통비': 'badge-secondary',
			'사무용품': 'badge-accent',
			'회의비': 'badge-info',
			'기타': 'badge-ghost',
			'미분류': 'badge-ghost'
		};
		return categoryClasses[category] || 'badge-ghost';
	}
</script>

<div class="card bg-base-100 shadow-xl">
	<div class="card-body">
		<h2 class="card-title mb-4">
			<svg
				xmlns="http://www.w3.org/2000/svg"
				fill="none"
				viewBox="0 0 24 24"
				class="h-6 w-6 stroke-current"
			>
				<path
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="2"
					d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
				></path>
			</svg>
			전체 거래 내역
			<span class="badge badge-neutral">{transactions.length}건</span>
		</h2>

		{#if sortedTransactions.length === 0}
			<div class="text-center py-8 text-base-content/60">
				거래 내역이 없습니다.
			</div>
		{:else}
			<div class="overflow-x-auto">
				<table class="table table-sm">
					<thead>
						<tr>
							<th>날짜</th>
							<th>거래처</th>
							<th>카테고리</th>
							<th class="text-right">금액</th>
							<th>상태</th>
						</tr>
					</thead>
					<tbody>
						{#each sortedTransactions as transaction (transaction.id)}
							<tr class="hover">
								<td class="whitespace-nowrap">
									{formatDate(transaction.date)}
								</td>
								<td class="font-medium">
									{transaction.merchant}
								</td>
								<td>
									<span class="badge {getCategoryBadgeClass(transaction.category)} badge-sm">
										{transaction.category}
									</span>
								</td>
								<td class="text-right font-mono">
									{formatCurrency(transaction.amount)}
								</td>
								<td>
									{#if transaction.status}
										<span class="badge badge-outline badge-sm">
											{transaction.status}
										</span>
									{:else}
										-
									{/if}
								</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		{/if}
	</div>
</div>