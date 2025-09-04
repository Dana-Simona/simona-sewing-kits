import axios from 'axios';

import { useQuery } from '@tanstack/react-query';

import { TableNames } from '../../interfaces/dbInterfaces/tableNames';

interface QueryOptions<T> {
	where?: Record<string, any>;
	range?: string;
	returnFields?: Array<keyof T>;
	enabled?: boolean;
}

interface UseGetDataResult<T> {
	data: T[];
	error: Error | null;
	isLoading: boolean;
	isError: boolean;
	isSuccess: boolean;
	refetch: () => Promise<any>;
}

const useGetData = <T extends Record<string, any>>(
	fromTable: TableNames,
	options?: QueryOptions<T>
): UseGetDataResult<T> => {
	const queryKey = [
		fromTable,
		options?.where,
		options?.range,
		options?.returnFields,
	];

	const { data, error, isLoading, isError, isSuccess, refetch } = useQuery<
		T[],
		Error
	>({
		queryKey,
		queryFn: async () => {
			const response = await axios.post('/api/db-get', {
				table: fromTable,
				where: options?.where || {},
				range: options?.range,
				returnFields: options?.returnFields,
			});
			return response.data;
		},
		enabled: options?.enabled !== false,
		staleTime: 5 * 60 * 1000,
	});

	return {
		data: data ?? [],
		error: error || null,
		isLoading,
		isError,
		isSuccess,
		refetch,
	};
};

export default useGetData;
