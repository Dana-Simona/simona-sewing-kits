import axios from 'axios';
import { useState, useEffect, useCallback } from 'react';

import { TableNames } from '../interfaces/tableNames';

interface QueryOptions {
	where?: Record<string, any>;
}

interface FetchResult<T> {
	data: T | null;
	error: Error | null;
	isLoading: boolean;
	refetch: () => Promise<void>;
}

/**
 * Custom hook to fetch data from a PostgreSQL database
 * @param fromTable - Name of the table to fetch data from
 * @param options - Query options including where clause
 * @returns - An object containing data, error, loading state, and a refetch function
 */

function useGetData<T>(fromTable: TableNames, options?: QueryOptions): FetchResult<T[]> {
	const [data, setData] = useState<T[] | null>(null);
	const [error, setError] = useState<Error | null>(null);
	const [isLoading, setIsLoading] = useState<boolean>(true);

	const fetchData = useCallback(async () => {
		setIsLoading(true);
		try {
			const response = await axios.post('/api/db-get', {
				table: fromTable,
				where: options?.where || {},
			});
			setData(response.data);
			setError(null);
		} catch (err) {
			setError(err as Error);
		} finally {
			setIsLoading(false);
		}
	}, [fromTable, JSON.stringify(options)]);

	useEffect(() => {
		fetchData();
	}, [fetchData]);

	return { data, error, isLoading, refetch: fetchData };
}

export default useGetData;
