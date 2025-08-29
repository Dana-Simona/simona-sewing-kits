import axios from 'axios';

import { useInfiniteQuery } from '@tanstack/react-query';

import { TableNames } from '../../interfaces/tableNames';

interface InfiniteQueryOptions<T> {
	where?: Record<string, any>;
	returnFields?: Array<keyof T>;
	pageSize?: number;
}

const useInfiniteData = <T extends Record<string, any>>(
	fromTable: TableNames,
	options?: InfiniteQueryOptions<T>
) => {
	const pageSize = options?.pageSize || 20;

	return useInfiniteQuery({
		queryKey: [
			'infinite',
			fromTable,
			options?.where,
			options?.returnFields,
		],
		queryFn: async ({ pageParam = 0 }) => {
			const minRange = pageParam * pageSize;
			const maxRange = minRange + pageSize - 1;

			const response = await axios.post('/api/db-get', {
				table: fromTable,
				where: options?.where || {},
				range: `${minRange}-${maxRange}`,
				returnFields: options?.returnFields,
			});
			return response.data;
		},
		getNextPageParam: (lastPage, allPages) => {
			// If we got a full page, there might be more
			return lastPage.length === pageSize ? allPages.length : undefined;
		},
		getPreviousPageParam: (firstPage, allPages) => {
			return allPages.length > 1 ? allPages.length - 2 : undefined;
		},
		initialPageParam: 0,
		staleTime: 5 * 60 * 1000,
	});
};

export default useInfiniteData;
