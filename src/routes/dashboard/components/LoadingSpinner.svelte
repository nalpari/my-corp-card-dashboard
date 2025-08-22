<script lang="ts">
	export let message = '데이터를 불러오는 중...';
</script>

<div class="flex flex-col items-center justify-center py-12">
	<div class="loading loading-spinner loading-lg text-primary"></div>
	<p class="text-base-content/60 mt-4">{message}</p>
</div>
