# 📊 Notion DB 연동 거래 분석 대시보드 구현 계획

## 🎯 프로젝트 목표

Notion 데이터베이스에서 법인카드 거래 내역을 조회하고, 카테고리별로 분석하여 시각적으로 표현하는 대시보드 구축

## 📋 구현 사항

### 1. 환경 설정 및 패키지 설치

#### 필요한 패키지

```bash
# Notion API SDK
pnpm add @notionhq/client

# 차트 라이브러리
pnpm add chart.js chartjs-adapter-date-fns date-fns
pnpm add -D @types/chart.js

# 환경변수 관리
pnpm add dotenv
```

#### 환경변수 설정 (.env)

```env
NOTION_API_KEY=your_notion_integration_token
NOTION_DATABASE_ID=your_database_id
```

### 2. 프로젝트 구조

```
src/
├── lib/
│   ├── server/
│   │   └── notion.ts          # Notion 클라이언트 및 API 함수
│   ├── types/
│   │   └── transaction.ts     # 거래 데이터 타입 정의
│   └── utils/
│       └── dataProcessor.ts   # 데이터 처리 유틸리티
├── routes/
│   ├── api/
│   │   └── transactions/
│   │       └── +server.ts     # 거래 데이터 API 엔드포인트
│   └── dashboard/
│       ├── +page.svelte       # 대시보드 메인 페이지
│       ├── +page.server.ts    # 서버사이드 데이터 로딩
│       └── components/
│           ├── TransactionChart.svelte    # 차트 컴포넌트
│           ├── CategoryBreakdown.svelte   # 카테고리별 분석
│           └── SummaryStats.svelte        # 요약 통계
```

### 3. Notion 데이터베이스 스키마

#### 예상 거래 내역 테이블 구조

```typescript
interface NotionTransaction {
	id: string;
	properties: {
		거래일자: { date: { start: string } };
		거래처: { title: [{ text: { content: string } }] };
		금액: { number: number };
		카테고리: { select: { name: string } };
		설명: { rich_text: [{ text: { content: string } }] };
		상태: { select: { name: string } };
	};
}
```

### 4. 주요 기능 구현

#### 4.1 Notion 클라이언트 설정 (lib/server/notion.ts)

```typescript
import { Client } from '@notionhq/client';
import { NOTION_API_KEY, NOTION_DATABASE_ID } from '$env/static/private';

const notion = new Client({
	auth: NOTION_API_KEY
});

export async function getTransactions(filters?: any) {
	const response = await notion.databases.query({
		database_id: NOTION_DATABASE_ID,
		filter: filters,
		sorts: [
			{
				property: '거래일자',
				direction: 'descending'
			}
		]
	});

	return response.results;
}
```

#### 4.2 데이터 처리 유틸리티 (lib/utils/dataProcessor.ts)

```typescript
export function groupByCategory(transactions: Transaction[]) {
	return transactions.reduce((acc, transaction) => {
		const category = transaction.category || '미분류';
		if (!acc[category]) {
			acc[category] = {
				total: 0,
				count: 0,
				transactions: []
			};
		}
		acc[category].total += transaction.amount;
		acc[category].count += 1;
		acc[category].transactions.push(transaction);
		return acc;
	}, {} as CategoryGroup);
}

export function calculateMonthlyTrend(transactions: Transaction[]) {
	// 월별 거래 추이 계산
}
```

#### 4.3 API 엔드포인트 (routes/api/transactions/+server.ts)

```typescript
import { json } from '@sveltejs/kit';
import { getTransactions } from '$lib/server/notion';

export async function GET({ url }) {
	const startDate = url.searchParams.get('startDate');
	const endDate = url.searchParams.get('endDate');
	const category = url.searchParams.get('category');

	const filters = buildFilters({ startDate, endDate, category });
	const transactions = await getTransactions(filters);

	return json(transactions);
}
```

### 5. 차트 시각화 구현

#### 5.1 차트 컴포넌트 예시 (TransactionChart.svelte)

```svelte
<script lang="ts">
	import { onMount } from 'svelte';
	import Chart from 'chart.js/auto';

	export let data: CategoryData;

	let canvas: HTMLCanvasElement;
	let chart: Chart;

	onMount(() => {
		const ctx = canvas.getContext('2d');
		chart = new Chart(ctx, {
			type: 'doughnut',
			data: {
				labels: Object.keys(data),
				datasets: [
					{
						data: Object.values(data).map((d) => d.total),
						backgroundColor: generateColors(Object.keys(data).length)
					}
				]
			},
			options: {
				responsive: true,
				plugins: {
					legend: {
						position: 'right'
					}
				}
			}
		});

		return () => chart.destroy();
	});
</script>

<canvas bind:this={canvas}></canvas>
```

### 6. 대시보드 페이지 구현

#### 6.1 서버사이드 데이터 로딩 (+page.server.ts)

```typescript
import { getTransactions } from '$lib/server/notion';
import { groupByCategory, calculateMonthlyTrend } from '$lib/utils/dataProcessor';

export async function load() {
	const transactions = await getTransactions();
	const processedData = processTransactions(transactions);

	return {
		categoryBreakdown: groupByCategory(processedData),
		monthlyTrend: calculateMonthlyTrend(processedData),
		totalAmount: calculateTotal(processedData),
		transactionCount: processedData.length
	};
}
```

#### 6.2 대시보드 UI (+page.svelte)

```svelte
<script lang="ts">
	export let data;
</script>

<div class="container mx-auto p-6">
	<h1 class="mb-6 text-3xl font-bold">법인카드 거래 분석 대시보드</h1>

	<div class="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
		<SummaryStats {data} />
	</div>

	<div class="grid grid-cols-1 gap-6 lg:grid-cols-2">
		<div class="card bg-base-100 shadow-xl">
			<div class="card-body">
				<h2 class="card-title">카테고리별 지출</h2>
				<TransactionChart data={data.categoryBreakdown} />
			</div>
		</div>

		<div class="card bg-base-100 shadow-xl">
			<div class="card-body">
				<h2 class="card-title">월별 지출 추이</h2>
				<TrendChart data={data.monthlyTrend} />
			</div>
		</div>
	</div>

	<div class="mt-6">
		<CategoryBreakdown data={data.categoryBreakdown} />
	</div>
</div>
```

### 7. 구현 순서

1. **환경 설정**
   - [ ] .env 파일 생성 및 Notion API 키 설정
   - [ ] 필요한 패키지 설치

2. **타입 정의**
   - [ ] Transaction 타입 정의
   - [ ] Notion Response 타입 정의

3. **Notion 연동**
   - [ ] Notion 클라이언트 설정
   - [ ] 데이터베이스 쿼리 함수 구현
   - [ ] 데이터 변환 로직 구현

4. **데이터 처리**
   - [ ] 카테고리별 그룹핑 함수
   - [ ] 월별 추이 계산 함수
   - [ ] 통계 계산 유틸리티

5. **API 구현**
   - [ ] 거래 내역 조회 엔드포인트
   - [ ] 필터링 및 정렬 기능

6. **UI 컴포넌트**
   - [ ] 차트 컴포넌트 구현
   - [ ] 통계 카드 컴포넌트
   - [ ] 테이블 컴포넌트

7. **대시보드 페이지**
   - [ ] 레이아웃 구성
   - [ ] 데이터 로딩 및 표시
   - [ ] 반응형 디자인 적용

### 8. 추가 고려사항

#### 보안

- API 키는 서버사이드에서만 사용
- 환경변수로 민감한 정보 관리
- CORS 설정 확인

#### 성능

- 데이터 캐싱 전략
- 페이지네이션 구현
- 로딩 상태 표시

#### 사용성

- 날짜 범위 필터
- 카테고리 필터
- 내보내기 기능 (CSV, PDF)

#### 확장성

- 다중 데이터베이스 지원
- 실시간 업데이트 (선택사항)
- 예산 대비 지출 분석

### 9. 테스트 계획

1. **단위 테스트**
   - 데이터 처리 함수
   - 유틸리티 함수

2. **통합 테스트**
   - Notion API 연동
   - 데이터 플로우

3. **E2E 테스트**
   - 대시보드 로딩
   - 차트 렌더링
   - 필터링 기능

### 10. 배포 준비

1. **환경변수 설정**
   - 프로덕션 Notion API 키
   - 프로덕션 데이터베이스 ID

2. **빌드 최적화**
   - 차트 라이브러리 트리 쉐이킹
   - 이미지 최적화

3. **모니터링**
   - API 호출 로깅
   - 에러 트래킹
