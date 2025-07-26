import axios from 'axios';
import { useState } from 'react';

import { TableNames } from '../../interfaces/tableNames';

interface QueryOptions {
	where?: Record<string, any>;
	range?: string;
}

interface FetchResult<T> {
	error: Error | null;
	isLoading: boolean;
	getData: (options?: QueryOptions) => Promise<T>;
}

function useGetData<T>(fromTable: TableNames): FetchResult<T[]> {
	const [error, setError] = useState<Error | null>(null);
	const [isLoading, setIsLoading] = useState<boolean>(false);

	const getData = async (options?: QueryOptions) => {
		setIsLoading(true);
		try {
			const response = await axios.post('/api/db-get', {
				table: fromTable,
				where: options?.where || {},
				range: options?.range,
			});
			setError(null);
			return response.data;
		} catch (err) {
			setError(err as Error);
		} finally {
			setIsLoading(false);
		}
	};

	return { error, isLoading, getData };
}

export default useGetData;
