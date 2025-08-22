<script lang="ts">
	import { formatCurrency, formatNumber } from '$lib/utils/dataProcessor';

	export let totalAmount: number;
	export let transactionCount: number;
	export let averageTransaction: number;
	export let topCategory: { name: string; amount: number } | null;
</script>

<div class="stats stats-vertical w-full shadow lg:stats-horizontal">
	<div class="stat">
		<div class="stat-figure text-primary">
			<svg
				xmlns="http://www.w3.org/2000/svg"
				fill="none"
				viewBox="0 0 24 24"
				class="inline-block h-8 w-8 stroke-current"
			>
				<path
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="2"
					d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
				></path>
			</svg>
		</div>
		<div class="stat-title">총 지출액</div>
		<div class="stat-value text-primary">{formatCurrency(totalAmount)}</div>
		<div class="stat-desc">이번 달 누적</div>
	</div>

	<div class="stat">
		<div class="stat-figure text-secondary">
			<svg
				xmlns="http://www.w3.org/2000/svg"
				fill="none"
				viewBox="0 0 24 24"
				class="inline-block h-8 w-8 stroke-current"
			>
				<path
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="2"
					d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
				></path>
			</svg>
		</div>
		<div class="stat-title">거래 건수</div>
		<div class="stat-value text-secondary">{formatNumber(transactionCount)}건</div>
		<div class="stat-desc">총 거래 횟수</div>
	</div>

	<div class="stat">
		<div class="stat-figure text-accent">
			<svg
				xmlns="http://www.w3.org/2000/svg"
				fill="none"
				viewBox="0 0 24 24"
				class="inline-block h-8 w-8 stroke-current"
			>
				<path
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="2"
					d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
				></path>
			</svg>
		</div>
		<div class="stat-title">평균 거래액</div>
		<div class="stat-value text-accent">{formatCurrency(averageTransaction)}</div>
		<div class="stat-desc">건당 평균 지출</div>
	</div>

	{#if topCategory}
		<div class="stat">
			<div class="stat-figure text-info">
				<svg
					xmlns="http://www.w3.org/2000/svg"
					fill="none"
					viewBox="0 0 24 24"
					class="inline-block h-8 w-8 stroke-current"
				>
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
					></path>
				</svg>
			</div>
			<div class="stat-title">최다 지출 카테고리</div>
			<div class="stat-value text-lg text-info">{topCategory.name}</div>
			<div class="stat-desc">{formatCurrency(topCategory.amount)}</div>
		</div>
	{/if}
</div>
