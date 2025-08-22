<script lang="ts">
	export let error: string;
	export let type: 'error' | 'warning' | 'info' = 'error';

	const alertClasses = {
		error: 'alert-error',
		warning: 'alert-warning',
		info: 'alert-info'
	};

	const icons = {
		error: 'M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z',
		warning:
			'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z',
		info: 'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
	};
</script>

<div class="alert {alertClasses[type]} mb-6">
	<svg
		xmlns="http://www.w3.org/2000/svg"
		class="h-6 w-6 shrink-0 stroke-current"
		fill="none"
		viewBox="0 0 24 24"
	>
		<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d={icons[type]} />
	</svg>
	<div>
		<h3 class="font-bold">
			{#if type === 'error'}
				오류 발생
			{:else if type === 'warning'}
				경고
			{:else}
				알림
			{/if}
		</h3>
		<div class="text-xs">{error}</div>
		{#if type === 'error'}
			<div class="mt-2 text-xs">
				<strong>해결 방법:</strong>
				<ol class="mt-1 list-inside list-decimal">
					<li>인터넷 연결 상태를 확인해주세요</li>
					<li>Notion API 키가 유효한지 확인해주세요</li>
					<li>문제가 지속되면 서버를 재시작해주세요 (Ctrl+C 후 pnpm run dev)</li>
				</ol>
			</div>
		{/if}
	</div>
</div>
