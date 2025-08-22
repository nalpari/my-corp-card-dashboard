import { Client } from '@notionhq/client';
import { NOTION_API_KEY, NOTION_DATABASE_ID } from '$env/static/private';

export async function testNotionConnection() {
	try {
		const notion = new Client({
			auth: NOTION_API_KEY
		});

		// 데이터베이스 정보 가져오기
		const database = await notion.databases.retrieve({
			database_id: NOTION_DATABASE_ID
		});

		console.log('✅ Notion 데이터베이스 연결 성공!');
		console.log('📋 데이터베이스 제목:', (database as any).title?.[0]?.plain_text || '제목 없음');
		console.log('\n📊 데이터베이스 속성들:');

		Object.entries(database.properties).forEach(([key, value]) => {
			console.log(`  - ${key}: ${value.type}`);
		});

		// 간단한 쿼리 테스트
		const response = await notion.databases.query({
			database_id: NOTION_DATABASE_ID,
			page_size: 1
		});

		console.log(`\n📄 총 ${response.results.length}개의 항목을 찾았습니다.`);

		return {
			success: true,
			properties: Object.keys(database.properties),
			title: (database as any).title?.[0]?.plain_text || '제목 없음'
		};
	} catch (error) {
		console.error('❌ Notion 연결 실패:', error);
		return {
			success: false,
			error: error instanceof Error ? error.message : 'Unknown error'
		};
	}
}
