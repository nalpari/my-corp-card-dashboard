<script lang="ts">
	import { createEventDispatcher } from 'svelte';
	
	const dispatch = createEventDispatcher();
	
	export let categories: string[] = [];
	export let selectedCategory = '';
	
	function handleFilter() {
		dispatch('filter', {
			category: selectedCategory
		});
	}
	
	function handleReset() {
		selectedCategory = '';
		handleFilter();
	}
</script>

<div class="card bg-base-100 shadow-sm">
	<div class="card-body p-4">
		<h3 class="font-semibold mb-3">🏷️ 카테고리 필터</h3>
		
		<div class="form-control">
			<select 
				bind:value={selectedCategory}
				on:change={handleFilter}
				class="select select-bordered select-sm w-full"
			>
				<option value="">전체 카테고리</option>
				{#each categories as category}
					<option value={category}>{category}</option>
				{/each}
			</select>
		</div>
		
		{#if selectedCategory}
			<button 
				class="btn btn-outline btn-sm mt-2" 
				on:click={handleReset}
			>
				필터 초기화
			</button>
		{/if}
	</div>
</div>