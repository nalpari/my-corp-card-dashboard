<script lang="ts">
	import { createEventDispatcher } from 'svelte';
	import { format } from 'date-fns';
	
	const dispatch = createEventDispatcher();
	
	// 고정된 시작 날짜: 2025-06-01
	const fixedStartDate = '2025-06-01';
	let startDate = fixedStartDate;
	let endDate = '';
	
	// 현재 날짜
	const now = new Date();
	
	// 기본값: 2025-06-01부터 오늘까지
	endDate = format(now, 'yyyy-MM-dd');
	
	function handleFilter() {
		dispatch('filter', {
			startDate,
			endDate
		});
	}
	
	function handleReset() {
		startDate = fixedStartDate;
		endDate = format(now, 'yyyy-MM-dd');
		handleFilter();
	}
	
	// 빠른 선택 옵션
	function setThisMonth() {
		const firstDay = new Date(now.getFullYear(), now.getMonth(), 1);
		const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0);
		startDate = format(firstDay, 'yyyy-MM-dd'); // 이번 달 첫날
		endDate = format(lastDay, 'yyyy-MM-dd'); // 이번 달 마지막날
		handleFilter();
	}
	
	function setLastMonth() {
		const lastMonthFirst = new Date(now.getFullYear(), now.getMonth() - 1, 1);
		const lastMonthEnd = new Date(now.getFullYear(), now.getMonth(), 0);
		startDate = format(lastMonthFirst, 'yyyy-MM-dd'); // 지난달 첫날
		endDate = format(lastMonthEnd, 'yyyy-MM-dd'); // 지난달 마지막날
		handleFilter();
	}
	
	function setLast30Days() {
		const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
		startDate = format(thirtyDaysAgo, 'yyyy-MM-dd'); // 30일 전
		endDate = format(now, 'yyyy-MM-dd'); // 오늘
		handleFilter();
	}
</script>

<div class="card bg-base-100 shadow-sm">
	<div class="card-body p-4">
		<h3 class="font-semibold mb-3">📅 기간 필터</h3>
		
		<div class="flex flex-wrap gap-2 mb-3">
			<button class="btn btn-sm btn-outline" on:click={setThisMonth}>
				이번 달
			</button>
			<button class="btn btn-sm btn-outline" on:click={setLastMonth}>
				지난 달
			</button>
			<button class="btn btn-sm btn-outline" on:click={setLast30Days}>
				최근 30일
			</button>
		</div>
		
		<div class="grid grid-cols-1 md:grid-cols-2 gap-3">
			<div class="form-control">
				<label class="label" for="start-date">
					<span class="label-text">시작일</span>
				</label>
				<input 
					id="start-date"
					type="date" 
					bind:value={startDate}
					class="input input-bordered input-sm"
				/>
			</div>
			
			<div class="form-control">
				<label class="label" for="end-date">
					<span class="label-text">종료일</span>
				</label>
				<input 
					id="end-date"
					type="date" 
					bind:value={endDate}
					class="input input-bordered input-sm"
				/>
			</div>
		</div>
		
		<div class="flex gap-2 mt-3">
			<button class="btn btn-primary btn-sm flex-1" on:click={handleFilter}>
				필터 적용
			</button>
			<button class="btn btn-outline btn-sm" on:click={handleReset}>
				초기화
			</button>
		</div>
	</div>
</div>