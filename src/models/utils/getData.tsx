import { useState, useEffect } from 'react';

const useFetchData = <T,>(table: string, id?: string | number) => {
	const [data, setData] = useState<T | null>(null);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		const fetchData = async () => {
			try {
				const response = await fetch(`/api/db?table=${table}${id ? `&id=${id}` : ''}`);
				const result = await response.json();
				setData(result);
			} catch (error) {
				console.error('Error fetching data:', error);
				setError('Failed to fetch data');
			}
		};

		fetchData();
	}, [table, id]);

	return { data, error };
};

export default useFetchData;
