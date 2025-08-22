<script lang="ts">
	import { onMount } from 'svelte';
	import { browser } from '$app/environment';

	let themeSelector: HTMLSelectElement;

	onMount(() => {
		if (!browser) return;
		
		// 저장된 테마 적용
		const savedTheme = localStorage.getItem('theme');
		if (savedTheme) {
			document.documentElement.setAttribute('data-theme', savedTheme);
			if (themeSelector) {
				themeSelector.value = savedTheme;
			}
		}
	});

	function handleThemeChange(event: Event) {
		if (!browser) return;
		
		const target = event.target as HTMLSelectElement;
		const theme = target.value;
		
		if (theme) {
			document.documentElement.setAttribute('data-theme', theme);
			localStorage.setItem('theme', theme);
		} else {
			document.documentElement.removeAttribute('data-theme');
			localStorage.removeItem('theme');
		}
	}
</script>

<div class="flex min-h-screen items-center justify-center bg-base-100 p-4">
	<div class="card w-full max-w-2xl bg-base-100 shadow-xl">
		<div class="card-body">
			<h1 class="card-title mb-4 text-4xl font-bold">🎉 My Corp Card Dashboard</h1>

			<div class="alert alert-success mb-6">
				<svg
					xmlns="http://www.w3.org/2000/svg"
					class="h-6 w-6 shrink-0 stroke-current"
					fill="none"
					viewBox="0 0 24 24"
				>
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
					/>
				</svg>
				<span>DaisyUI 5.0 설치 완료! 이제 예쁜 컴포넌트들을 사용할 수 있어! 💕</span>
			</div>

			<div class="divider">컴포넌트 예제</div>

			<!-- 버튼 컴포넌트 -->
			<div class="mb-6">
				<h2 class="mb-3 text-xl font-semibold">버튼 스타일</h2>
				<div class="flex flex-wrap gap-2">
					<button class="btn">기본</button>
					<button class="btn btn-primary">Primary</button>
					<button class="btn btn-secondary">Secondary</button>
					<button class="btn btn-accent">Accent</button>
					<button class="btn btn-info">Info</button>
					<button class="btn btn-success">Success</button>
					<button class="btn btn-warning">Warning</button>
					<button class="btn btn-error">Error</button>
				</div>
			</div>

			<!-- 카드 컴포넌트 -->
			<div class="mb-6">
				<h2 class="mb-3 text-xl font-semibold">카드 컴포넌트</h2>
				<div class="stats shadow">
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
									d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
								></path>
							</svg>
						</div>
						<div class="stat-title">총 사용액</div>
						<div class="stat-value text-primary">25.6K</div>
						<div class="stat-desc">21% 증가</div>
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
									d="M13 10V3L4 14h7v7l9-11h-7z"
								></path>
							</svg>
						</div>
						<div class="stat-title">카드 사용</div>
						<div class="stat-value text-secondary">2.6M</div>
						<div class="stat-desc">21% 증가</div>
					</div>

					<div class="stat">
						<div class="stat-figure text-secondary">
							<div class="online avatar">
								<div class="w-16 rounded-full">
									<img
										src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
										alt="User avatar"
									/>
								</div>
							</div>
						</div>
						<div class="stat-value">86%</div>
						<div class="stat-title">할당액 사용률</div>
						<div class="stat-desc text-secondary">31 tasks remaining</div>
					</div>
				</div>
			</div>

			<!-- 테마 선택기 -->
			<div class="mb-6">
				<h2 class="mb-3 text-xl font-semibold">테마 선택</h2>
				<select 
					class="select-bordered select w-full max-w-xs" 
					bind:this={themeSelector}
					on:change={handleThemeChange}
				>
					<option value="">기본 테마</option>
					<option value="light">Light</option>
					<option value="dark">Dark</option>
					<option value="cupcake">Cupcake</option>
					<option value="bumblebee">Bumblebee</option>
					<option value="emerald">Emerald</option>
					<option value="corporate">Corporate</option>
					<option value="synthwave">Synthwave</option>
					<option value="retro">Retro</option>
					<option value="cyberpunk">Cyberpunk</option>
					<option value="valentine">Valentine</option>
				</select>
			</div>

			<div class="card-actions justify-end">
				<a href="/dashboard" class="btn btn-primary"> 대시보드 보기 </a>
				<a
					href="https://daisyui.com/components/"
					target="_blank"
					class="btn btn-primary btn-outline"
				>
					DaisyUI 문서
				</a>
			</div>
		</div>
	</div>
</div>
