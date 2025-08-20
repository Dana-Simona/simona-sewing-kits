import axios from 'axios';
import { useState } from 'react';
import { TableNames } from '../../interfaces/tableNames';

interface QueryOptions<T> {
	where?: Record<string, any>;
	range?: string;
	returnFields?: Array<keyof T>;
}

interface FetchResult<T> {
	error: Error | null;
	isLoading: boolean;
	getData: (options?: QueryOptions<T>) => Promise<T[]>;
}

const useGetData = <T extends Record<string, any>>(
	fromTable: TableNames
): FetchResult<T> => {
	const [error, setError] = useState<Error | null>(null);
	const [isLoading, setIsLoading] = useState<boolean>(false);

	const getData = async (options?: QueryOptions<T>): Promise<T[]> => {
		setIsLoading(true);
		try {
			const response = await axios.post('/api/db-get', {
				table: fromTable,
				where: options?.where || {},
				range: options?.range,
				returnFields: options?.returnFields,
			});
			setError(null);
			return response.data;
		} catch (err) {
			setError(err as Error);
			return [];
		} finally {
			setIsLoading(false);
		}
	};

	return { error, isLoading, getData };
};

export default useGetData;
