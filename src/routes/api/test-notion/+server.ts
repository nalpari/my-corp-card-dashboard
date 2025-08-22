import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { testNotionConnection } from '$lib/server/testConnection';

export const GET: RequestHandler = async () => {
	const result = await testNotionConnection();
	return json(result);
};
