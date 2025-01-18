import { useState, useEffect } from 'react';
import { TableNames } from '../interfaces/tableNames';

const useGetData = <T,>(table: TableNames, query?: Record<string, string | string[]>) => {
	const [data, setData] = useState<T[] | null>(null);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		const fetchData = async () => {
			try {
				const queryString =
					`/api/db?table=${table}&` +
					(query
						? Object.entries(query)
								.map(([key, value]) => {
									if (Array.isArray(value)) {
										return value.map((v) => `${key}=${encodeURIComponent(v)}`).join('&');
									}
									return `${key}=${encodeURIComponent(value)}`;
								})
								.join('&')
						: '');

				const response = await fetch(queryString);
				if (!response.ok) {
					throw new Error(`Error: ${response.statusText}`);
				}

				const result = await response.json();
				setData(result);
			} catch (error) {
				console.error('Error fetching data:', error);
				setError('Failed to fetch data');
			}
		};

		fetchData();
	}, []);

	return { data, error };
};

export default useGetData;
