import axios from 'axios';
import { useInfiniteQuery } from '@tanstack/react-query';
import { TableNames } from '../../interfaces/dbInterfaces/tableNames';

interface InfiniteQueryOptions<T> {
	where?: Record<string, any>;
	returnFields?: Array<keyof T>;
	pageSize?: number;
}

interface InfiniteResponse<T> {
	data: T[];
	pagination: {
		page: number;
		pageSize: number;
		totalCount: number;
		totalPages: number;
		hasNext: boolean;
		hasPrev: boolean;
	};
}

const useInfiniteData = <T extends Record<string, any>>(
	fromTable: TableNames,
	options?: InfiniteQueryOptions<T>
) => {
	const pageSize = options?.pageSize || 20;

	return useInfiniteQuery<InfiniteResponse<T>, Error>({
		queryKey: [
			'infinite',
			fromTable,
			options?.where,
			options?.returnFields,
			pageSize,
		],
		queryFn: async ({ pageParam = 0 }): Promise<InfiniteResponse<T>> => {
			const response = await axios.post('/api/db-infinite', {
				table: fromTable,
				where: options?.where || {},
				page: pageParam,
				pageSize: pageSize,
				returnFields: options?.returnFields,
			});

			return response.data;
		},
		getNextPageParam: (lastPage) => {
			return lastPage.pagination.hasNext
				? lastPage.pagination.page + 1
				: undefined;
		},
		getPreviousPageParam: (firstPage) => {
			return firstPage.pagination.hasPrev
				? firstPage.pagination.page - 1
				: undefined;
		},
		initialPageParam: 0,
		staleTime: 5 * 60 * 1000,
	});
};

export default useInfiniteData;
