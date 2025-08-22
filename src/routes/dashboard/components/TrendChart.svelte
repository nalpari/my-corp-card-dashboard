<script lang="ts">
	import { onMount } from 'svelte';
	import Chart from 'chart.js/auto';
	import type { MonthlyTrend } from '$lib/types/transaction';
	import { formatCurrency } from '$lib/utils/dataProcessor';

	export let data: MonthlyTrend[];

	let canvas: HTMLCanvasElement;
	let chart: Chart | null = null;

	onMount(() => {
		const ctx = canvas.getContext('2d');
		if (!ctx) return;

		const labels = data.map((d) => d.month);
		const amounts = data.map((d) => d.total);

		chart = new Chart(ctx, {
			type: 'line',
			data: {
				labels,
				datasets: [
					{
						label: '월별 지출',
						data: amounts,
						borderColor: '#4ECDC4',
						backgroundColor: 'rgba(78, 205, 196, 0.1)',
						borderWidth: 2,
						fill: true,
						tension: 0.3,
						pointRadius: 4,
						pointBackgroundColor: '#4ECDC4',
						pointBorderColor: '#fff',
						pointBorderWidth: 2
					}
				]
			},
			options: {
				responsive: true,
				maintainAspectRatio: false,
				plugins: {
					legend: {
						display: false
					},
					tooltip: {
						callbacks: {
							label: (context) => {
								const value = context.parsed.y || 0;
								return `지출액: ${formatCurrency(value)}`;
							}
						}
					}
				},
				scales: {
					y: {
						beginAtZero: true,
						ticks: {
							color: '#ffffff', // White color for visibility
							callback: (value) => {
								return formatCurrency(Number(value));
							}
						},
						grid: {
							color: 'rgba(255, 255, 255, 0.1)' // Subtle white grid lines
						}
					},
					x: {
						ticks: {
							color: '#ffffff' // White color for visibility
						},
						grid: {
							color: 'rgba(255, 255, 255, 0.1)' // Subtle white grid lines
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
