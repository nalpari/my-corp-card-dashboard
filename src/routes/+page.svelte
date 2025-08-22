<script lang="ts">
	import type { PageData } from './$types';
	import { goto } from '$app/navigation';
	import { page } from '$app/stores';
	import { SvelteURLSearchParams } from 'svelte/reactivity';
	import CategoryChart from './dashboard/components/CategoryChart.svelte';
	import TrendChart from './dashboard/components/TrendChart.svelte';
	import SummaryStats from './dashboard/components/SummaryStats.svelte';
	import CategoryBreakdown from './dashboard/components/CategoryBreakdown.svelte';
	import DateFilter from './dashboard/components/DateFilter.svelte';
	import CategoryFilter from './dashboard/components/CategoryFilter.svelte';
	import LoadingSpinner from './dashboard/components/LoadingSpinner.svelte';
	import ErrorAlert from './dashboard/components/ErrorAlert.svelte';
	import TransactionList from './dashboard/components/TransactionList.svelte';
	import { generateCSV, downloadCSV } from '$lib/utils/exportUtils';

	export let data: PageData;

	let isLoading = false;
	let currentStartDate = $page.url.searchParams.get('startDate') || '';
	let currentEndDate = $page.url.searchParams.get('endDate') || '';
	let currentCategory = $page.url.searchParams.get('category') || '';

	$: hasData = data.transactionCount > 0;
	$: topCategory =
		data.topCategories.length > 0
			? { name: data.topCategories[0].name, amount: data.topCategories[0].amount }
			: null;

	async function handleDateFilter(event: CustomEvent<{ startDate: string; endDate: string }>) {
		isLoading = true;
		const { startDate, endDate } = event.detail;
		const params = new URLSearchParams();

		if (startDate) params.set('startDate', startDate);
		if (endDate) params.set('endDate', endDate);
		if (currentCategory) params.set('category', currentCategory);

		await goto(`/?${params.toString()}`);
		isLoading = false;
	}

	async function handleCategoryFilter(event: CustomEvent<{ category: string }>) {
		isLoading = true;
		const { category } = event.detail;
		const params = new URLSearchParams();

		if (currentStartDate) params.set('startDate', currentStartDate);
		if (currentEndDate) params.set('endDate', currentEndDate);
		if (category) params.set('category', category);

		await goto(`/?${params.toString()}`);
		isLoading = false;
	}

	function handleExportCSV() {
		const csvContent = generateCSV(data.transactions || []);
		downloadCSV(
			data.transactions || [],
			`법인카드_거래내역_${new Date().toISOString().split('T')[0]}.csv`
		);
	}
</script>

<div class="min-h-screen bg-base-200">
	<div class="container mx-auto p-6">
		<div class="mb-8">
			<h1 class="mb-2 text-4xl font-bold">📊 법인카드 거래 분석 대시보드</h1>
			<p class="text-base-content/70">Notion 데이터베이스와 연동된 실시간 거래 분석</p>
		</div>

		<!-- Filters Section -->
		<div class="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
			<div class="lg:col-span-1">
				<DateFilter
					startDate={currentStartDate}
					endDate={currentEndDate}
					on:filter={handleDateFilter}
				/>
			</div>
			<div class="lg:col-span-1">
				<CategoryFilter
					categories={data.categories || []}
					selectedCategory={currentCategory}
					on:filter={handleCategoryFilter}
				/>
			</div>
			<div class="lg:col-span-1">
				<button class="btn btn-primary w-full" on:click={handleExportCSV} disabled={!hasData}>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						fill="none"
						viewBox="0 0 24 24"
						class="mr-2 h-5 w-5 stroke-current"
					>
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
						/>
					</svg>
					CSV 내보내기
				</button>
			</div>
		</div>

		{#if isLoading}
			<LoadingSpinner message="데이터를 불러오는 중..." />
		{:else if data.error}
			<ErrorAlert error={data.error} type="error" />
		{:else if hasData}
			<div class="mb-8">
				<SummaryStats
					totalAmount={data.totalAmount}
					transactionCount={data.transactionCount}
					averageTransaction={data.averageTransaction}
					{topCategory}
				/>
			</div>

			<div class="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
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
									d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z"
								></path>
								<path
									stroke-linecap="round"
									stroke-linejoin="round"
									stroke-width="2"
									d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z"
								></path>
							</svg>
							카테고리별 지출 분석
						</h2>
						<CategoryChart data={data.categoryBreakdown} />
					</div>
				</div>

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
									d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
								></path>
							</svg>
							월별 지출 추이
						</h2>
						<TrendChart data={data.monthlyTrend} />
					</div>
				</div>
			</div>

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
								d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
							></path>
						</svg>
						카테고리별 상세 내역
					</h2>
					<CategoryBreakdown data={data.categoryBreakdown} />
				</div>
			</div>

			<!-- 전체 거래 내역 리스트 -->
			<div class="mt-8">
				<TransactionList transactions={data.transactions || []} />
			</div>
		{:else}
			<div class="card bg-base-100 shadow-xl">
				<div class="card-body">
					<div class="flex flex-col items-center justify-center py-12">
						<svg
							xmlns="http://www.w3.org/2000/svg"
							fill="none"
							viewBox="0 0 24 24"
							class="text-base-content/30 mb-4 h-16 w-16 stroke-current"
						>
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
							></path>
						</svg>
						<h3 class="mb-2 text-lg font-semibold">거래 데이터가 없습니다</h3>
						<p class="text-base-content/60 max-w-md text-center">
							Notion 데이터베이스에 거래 내역을 추가하면 여기에 표시됩니다.
						</p>
					</div>
				</div>
			</div>
		{/if}
	</div>
</div>
