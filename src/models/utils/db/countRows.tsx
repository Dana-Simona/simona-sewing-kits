import axios from 'axios';
import { useState } from 'react';

import { TableNames } from '@/models/interfaces/tableNames';

const useCountRows = () => {
	const [count, setCount] = useState<number | null>(null);
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState<Error | null>(null);

	const getCount = async (table: TableNames, where?: Record<string, any>) => {
		setIsLoading(true);
		try {
			const response = await axios.post('/api/db-countRows', {
				query: 'COUNT',
				table,
				where,
			});
			setCount(response.data.count);
			return response.data.count;
		} catch (err) {
			setError(err as Error);
		} finally {
			setIsLoading(false);
		}
	};

	return { count, isLoading, error, getCount };
};

export default useCountRows;
