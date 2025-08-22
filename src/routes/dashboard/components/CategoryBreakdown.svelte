<script lang="ts">
	import type { CategoryGroup } from '$lib/types/transaction';
	import { formatCurrency, formatNumber } from '$lib/utils/dataProcessor';

	export let data: CategoryGroup;

	const sortedCategories = Object.entries(data).sort(([, a], [, b]) => b.total - a.total);
</script>

<div class="overflow-x-auto">
	<table class="table table-zebra">
		<thead>
			<tr>
				<th>카테고리</th>
				<th class="text-right">거래 건수</th>
				<th class="text-right">총 금액</th>
				<th class="text-right">비율</th>
				<th>사용률</th>
			</tr>
		</thead>
		<tbody>
			{#each sortedCategories as [category, info] (category)}
				<tr>
					<td class="font-medium">{category}</td>
					<td class="text-right">{formatNumber(info.count)}건</td>
					<td class="text-right">{formatCurrency(info.total)}</td>
					<td class="text-right">{(info.percentage || 0).toFixed(1)}%</td>
					<td>
						<progress class="progress progress-primary w-20" value={info.percentage || 0} max="100"
						></progress>
					</td>
				</tr>
			{/each}
		</tbody>
	</table>
</div>
