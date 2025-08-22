<script lang="ts">
	import { onMount } from 'svelte';
	import Chart from 'chart.js/auto';
	import type { CategoryGroup } from '$lib/types/transaction';
	import { generateChartColors, formatCurrency } from '$lib/utils/dataProcessor';

	export let data: CategoryGroup;

	let canvas: HTMLCanvasElement;
	let chart: Chart | null = null;

	onMount(() => {
		const ctx = canvas.getContext('2d');
		if (!ctx) return;

		const categories = Object.keys(data);
		const amounts = categories.map((cat) => data[cat].total);
		const colors = generateChartColors(categories.length);

		// Calculate percentages for labels
		const total = amounts.reduce((a, b) => a + b, 0);
		const labelsWithPercentage = categories.map((cat, i) => {
			const percentage = ((amounts[i] / total) * 100).toFixed(1);
			return `${cat}: ${percentage}%`;
		});

		chart = new Chart(ctx, {
			type: 'doughnut',
			data: {
				labels: labelsWithPercentage,
				datasets: [
					{
						data: amounts,
						backgroundColor: colors,
						borderWidth: 2,
						borderColor: '#fff'
					}
				]
			},
			options: {
				responsive: true,
				maintainAspectRatio: false,
				plugins: {
					legend: {
						position: 'right',
						labels: {
							padding: 15,
							color: 'rgb(255, 255, 255)', // Explicit white RGB
							font: {
								size: 12
							}
						}
					},
					tooltip: {
						callbacks: {
							label: (context) => {
								const originalLabel = categories[context.dataIndex] || '';
								const value = context.parsed || 0;
								return `${originalLabel}: ${formatCurrency(value)}`;
							}
						}
					}
				}
			}
		});

		return () => {
			if (chart) {
				chart.destroy();
			}
		};
	});
</script>

<div class="h-full min-h-[300px] w-full">
	<canvas bind:this={canvas}></canvas>
</div>
