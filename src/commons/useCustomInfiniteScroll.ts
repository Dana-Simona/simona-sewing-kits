'use client';
import { useState } from 'react';

interface UseCustomInfiniteScrollProps<T extends Record<string, unknown>> {
	items: Partial<T>[];
	fetchData: (page: number) => Promise<void>;
	totalProductsAmount: number;
	whereClause?: Partial<T>[];
}

export const useCustomInfiniteScroll = <T extends Record<string, unknown>>({
	items,
	totalProductsAmount,
	fetchData,
}: UseCustomInfiniteScrollProps<T>) => {
	const [page, setPage] = useState(1);

	const handleLoadMoreData = async () => {
		try {
			const nextPage = page + 1;
			await fetchData(nextPage);
			setPage(nextPage);
		} catch (error) {
			console.error('Failed to load more data:', error);
		}
	};

	return {
		page,
		handleLoadMoreData,
		hasMore: totalProductsAmount > items.length,
	};
};
