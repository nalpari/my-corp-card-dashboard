# 📚 Notion 데이터베이스 설정 가이드

## 1. Notion Integration 생성

1. [Notion Developers](https://www.notion.so/my-integrations) 페이지 방문
2. "New integration" 클릭
3. Integration 정보 입력:
   - Name: "My Corp Card Dashboard"
   - Associated workspace: 사용할 워크스페이스 선택
   - Capabilities: Read content 체크

4. Submit 후 생성된 **Internal Integration Token** 복사

## 2. Notion 데이터베이스 생성

### 데이터베이스 구조

다음 속성들을 가진 데이터베이스를 생성하세요:

| 속성명   | 타입   | 설명                 |
| -------- | ------ | -------------------- |
| 거래처   | Title  | 거래처 이름 (필수)   |
| 거래일자 | Date   | 거래 날짜 (필수)     |
| 금액     | Number | 거래 금액 (필수)     |
| 카테고리 | Select | 지출 카테고리 (필수) |
| 설명     | Text   | 거래 설명 (선택)     |
| 상태     | Select | 거래 상태 (선택)     |

### 카테고리 예시

- 식비
- 교통비
- 사무용품
- 회의비
- 출장비
- 복리후생
- 마케팅
- IT/소프트웨어
- 기타

## 3. Integration 연결

1. 생성한 데이터베이스 페이지에서 우측 상단 "..." 메뉴 클릭
2. "Add connections" 선택
3. 생성한 Integration 선택하여 연결

## 4. Database ID 찾기

1. 데이터베이스 페이지 URL 확인
2. URL 형식: `https://www.notion.so/workspace-name/xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx?v=...`
3. `?v=` 앞의 32자리 문자열이 Database ID

## 5. 프로젝트 설정

`.env` 파일 수정:

```env
NOTION_API_KEY=secret_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
NOTION_DATABASE_ID=xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
```

## 6. 테스트 데이터 추가

Notion 데이터베이스에 샘플 데이터 추가:

| 거래처         | 거래일자   | 금액   | 카테고리      | 설명             |
| -------------- | ---------- | ------ | ------------- | ---------------- |
| 스타벅스       | 2024-01-15 | 15000  | 식비          | 팀 미팅          |
| 우버           | 2024-01-16 | 25000  | 교통비        | 클라이언트 방문  |
| 쿠팡           | 2024-01-17 | 45000  | 사무용품      | 사무실 비품 구매 |
| 네이버클라우드 | 2024-01-18 | 150000 | IT/소프트웨어 | 클라우드 서비스  |

## 7. 대시보드 확인

1. 개발 서버 실행: `pnpm run dev`
2. http://localhost:5173/dashboard 접속
3. 데이터가 정상적으로 표시되는지 확인

## 문제 해결

### "NOTION_API_KEY is not configured" 오류

- `.env` 파일이 프로젝트 루트에 있는지 확인
- 서버 재시작 필요 (Ctrl+C 후 `pnpm run dev`)

### 데이터가 표시되지 않음

- Integration이 데이터베이스에 연결되어 있는지 확인
- 데이터베이스 속성명이 정확한지 확인 (거래일자, 거래처, 금액, 카테고리)
- Notion API 권한 확인

### API 호출 제한

- Notion API는 분당 3개 요청 제한이 있을 수 있음
- 프로덕션에서는 캐싱 구현 권장
