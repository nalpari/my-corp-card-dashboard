import type { Transaction } from '$lib/types/transaction';

interface CacheEntry {
	data: Transaction[];
	timestamp: number;
	key: string;
}

class TransactionCache {
	private cache = new Map<string, CacheEntry>();
	private readonly TTL = 5 * 60 * 1000; // 5분 캐시
	
	generateKey(filters?: { startDate?: string; endDate?: string; category?: string }): string {
		if (!filters) return 'all';
		return `${filters.startDate || ''}_${filters.endDate || ''}_${filters.category || ''}`;
	}
	
	get(filters?: { startDate?: string; endDate?: string; category?: string }): Transaction[] | null {
		const key = this.generateKey(filters);
		const entry = this.cache.get(key);
		
		if (!entry) return null;
		
		// TTL 체크
		if (Date.now() - entry.timestamp > this.TTL) {
			this.cache.delete(key);
			return null;
		}
		
		console.log(`📦 Cache hit for key: ${key}`);
		return entry.data;
	}
	
	set(data: Transaction[], filters?: { startDate?: string; endDate?: string; category?: string }): void {
		const key = this.generateKey(filters);
		
		// 캐시 크기 제한 (최대 10개 엔트리)
		if (this.cache.size >= 10) {
			const oldestKey = Array.from(this.cache.entries())
				.sort((a, b) => a[1].timestamp - b[1].timestamp)[0][0];
			this.cache.delete(oldestKey);
		}
		
		this.cache.set(key, {
			data,
			timestamp: Date.now(),
			key
		});
		
		console.log(`💾 Cached ${data.length} transactions with key: ${key}`);
	}
	
	clear(): void {
		this.cache.clear();
		console.log('🗑️ Cache cleared');
	}
	
	getStats(): { size: number; keys: string[] } {
		return {
			size: this.cache.size,
			keys: Array.from(this.cache.keys())
		};
	}
}

// 싱글톤 인스턴스
export const transactionCache = new TransactionCache();