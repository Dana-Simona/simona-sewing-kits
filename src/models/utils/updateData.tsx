import { useState, useCallback } from 'react';

type Query<T> = Partial<Record<keyof T, string | number>>; // Query fields and their values
type Updates<T> = Partial<T>; // Fields to update with their new values

const useUpdateData = <T,>(table: string) => {
	const [data, setData] = useState<T[] | null>(null); // Holds the updated data
	const [error, setError] = useState<string | null>(null); // Holds error messages
	const [loading, setLoading] = useState<boolean>(false); // Tracks loading state

	const updateData = useCallback(
		async (query: Query<T>, updates: Updates<T>) => {
			setLoading(true);
			try {
				// Construct query string for fetching rows
				const queryString = new URLSearchParams(
					Object.entries(query || {}).reduce<Record<string, string>>((acc, [key, value]) => {
						acc[key] = String(value);
						return acc;
					}, {})
				).toString();

				// Fetch existing rows that match the query
				const fetchResponse = await fetch(`/api/db?table=${table}${queryString ? `&${queryString}` : ''}`, {
					method: 'GET',
				});
				if (!fetchResponse.ok) {
					throw new Error(`Error fetching data: ${fetchResponse.statusText}`);
				}
				console.log(1);

				const existingData: T[] = await fetchResponse.json();

				if (existingData.length === 0) {
					throw new Error('No matching rows found to update');
				}

				// Apply updates to the fetched rows
				const updatedData = existingData.map((row) => ({
					...row,
					...updates,
				}));
				console.log(2);

				// Perform the update for each row
				for (const updatedRow of updatedData) {
					const updateResponse = await fetch(`/api/db?table=${table}`, {
						method: 'PUT',
						headers: {
							'Content-Type': 'application/json',
						},
						body: JSON.stringify(updatedRow),
					});
					console.log(3, updatedRow);

					if (!updateResponse.ok) {
						throw new Error(`Error updating data: ${updateResponse.statusText}`);
					}
				}

				// Update state with the new data
				setData(updatedData);
			} catch (err: any) {
				console.error('Update failed:', err);
				setError(err.message || 'Failed to update data');
			} finally {
				setLoading(false);
			}
		},
		[table]
	);

	return { data, error, loading, updateData };
};

export default useUpdateData;
