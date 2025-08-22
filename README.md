# 🏢 My Corp Card Dashboard

기업 카드 관리를 위한 모던한 대시보드 애플리케이션

## 📋 프로젝트 개요

My Corp Card Dashboard는 기업 카드 사용 현황을 실시간으로 모니터링하고 관리할 수 있는 웹 애플리케이션입니다. SvelteKit과 Tailwind CSS를 활용하여 빠르고 반응형인 사용자 인터페이스를 제공합니다.

## 🚀 주요 기능

- 📊 실시간 카드 사용 현황 모니터링
- 💳 카드별 상세 사용 내역 조회
- 📈 지출 통계 및 분석
- 🔔 알림 및 리포트 기능
- 🎨 모던하고 직관적인 UI/UX

## 🛠️ 기술 스택

### Frontend Framework

- **[SvelteKit](https://kit.svelte.dev/)** (v2.22) - 풀스택 웹 프레임워크
- **[Svelte 5](https://svelte.dev/)** - 최신 Runes 문법 사용
- **[TypeScript](https://www.typescriptlang.org/)** - 타입 안정성 보장

### Styling

- **[Tailwind CSS](https://tailwindcss.com/)** (v3.4) - 유틸리티 우선 CSS 프레임워크
- **PostCSS** - CSS 전처리기
- **Autoprefixer** - 브라우저 호환성 자동 처리

### Build & Development

- **[Vite](https://vitejs.dev/)** (v7) - 차세대 프론트엔드 빌드 도구
- **[pnpm](https://pnpm.io/)** - 빠르고 효율적인 패키지 매니저

### Code Quality

- **ESLint** - 코드 린팅
- **Prettier** - 코드 포매팅
- **svelte-check** - Svelte 타입 체킹
- **Playwright** - E2E 테스팅

## 📦 설치 및 실행

### 필수 요구사항

- Node.js 18.x 이상
- pnpm 8.x 이상

### 설치

```bash
# 레포지토리 클론
git clone [repository-url]
cd my-corp-card-dashboard

# 의존성 설치
pnpm install
```

### 개발 서버 실행

```bash
# 개발 서버 시작 (http://localhost:5173)
pnpm run dev

# 브라우저 자동 열기
pnpm run dev -- --open
```

### 프로덕션 빌드

```bash
# 프로덕션 빌드
pnpm run build

# 빌드 프리뷰 (http://localhost:4173)
pnpm run preview
```

## 📝 개발 명령어

| 명령어                 | 설명                   |
| ---------------------- | ---------------------- |
| `pnpm run dev`         | 개발 서버 실행         |
| `pnpm run build`       | 프로덕션 빌드          |
| `pnpm run preview`     | 빌드 결과물 프리뷰     |
| `pnpm run check`       | TypeScript 타입 체크   |
| `pnpm run check:watch` | 타입 체크 (watch 모드) |
| `pnpm run lint`        | ESLint & Prettier 체크 |
| `pnpm run format`      | Prettier 자동 포매팅   |
| `pnpm run test`        | E2E 테스트 실행        |

## 📁 프로젝트 구조

```
my-corp-card-dashboard/
├── src/
│   ├── routes/          # SvelteKit 라우팅
│   │   ├── +layout.svelte
│   │   └── +page.svelte
│   ├── lib/             # 공통 컴포넌트 및 유틸리티
│   │   ├── assets/      # 정적 에셋
│   │   └── index.ts
│   ├── app.css          # 글로벌 스타일 (Tailwind)
│   ├── app.d.ts         # TypeScript 타입 정의
│   └── app.html         # HTML 템플릿
├── static/              # 정적 파일
├── e2e/                 # E2E 테스트
├── tailwind.config.js   # Tailwind CSS 설정
├── postcss.config.js    # PostCSS 설정
├── svelte.config.js     # SvelteKit 설정
├── vite.config.ts       # Vite 설정
└── package.json
```

## 🎨 스타일링 가이드

이 프로젝트는 Tailwind CSS 3.4를 사용합니다:

- 모든 스타일링은 유틸리티 클래스로 구현
- 커스텀 스타일은 `app.css`에 정의
- 반응형 디자인 기본 적용

## 🧪 테스팅

```bash
# E2E 테스트 실행
pnpm run test

# 타입 체크
pnpm run check
```

## 🚢 배포

SvelteKit의 다양한 [어댑터](https://svelte.dev/docs/kit/adapters)를 통해 원하는 환경에 배포할 수 있습니다:

- Vercel
- Netlify
- Cloudflare Pages
- Node.js 서버
- Static 호스팅

## 📄 라이선스

이 프로젝트는 MIT 라이선스를 따릅니다.

## 🤝 기여하기

프로젝트에 기여하고 싶으시다면 PR을 보내주세요! 모든 기여를 환영합니다.

## 📞 문의

문의사항이 있으시면 이슈를 등록해주세요.
