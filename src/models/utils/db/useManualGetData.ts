import axios from 'axios';
import { useQueryClient } from '@tanstack/react-query';
import { TableNames } from '../../interfaces/dbInterfaces/tableNames';

interface QueryOptions<T> {
	where?: Record<string, any>;
	range?: string;
	returnFields?: Array<keyof T>;
}

const useManualGetData = <T extends Record<string, any>>(
	fromTable: TableNames
) => {
	const queryClient = useQueryClient();

	const getData = async (options?: QueryOptions<T>): Promise<T[]> => {
		const queryKey = [
			fromTable,
			options?.where,
			options?.range,
			options?.returnFields,
		];

		const cachedData = queryClient.getQueryData<T[]>(queryKey);
		if (cachedData) {
			return cachedData;
		}

		const response = await axios.post('/api/db-get', {
			table: fromTable,
			where: options?.where || {},
			range: options?.range,
			returnFields: options?.returnFields,
		});

		const data = response.data || [];

		queryClient.setQueryData(queryKey, data);
		return data;
	};

	return { getData };
};

export default useManualGetData;
