import axios from 'axios';
import { useState } from 'react';
import { TableNames } from '../../interfaces/tableNames';

interface CreateResult {
	isCreating: boolean;
	error: Error | null;
	createData: (addRow: Record<string, any>) => Promise<void>;
}

const useCreateData = (inTable: TableNames): CreateResult => {
	const [isCreating, setIsCreating] = useState<boolean>(false);
	const [error, setError] = useState<Error | null>(null);

	const createData = async (newRow: Record<string, any>) => {
		setIsCreating(true);

		try {
			await axios.post('/api/db-create', {
				table: inTable,
				newRow,
			});
			setError(null);
		} catch (err) {
			setError(err as Error);
		} finally {
			setIsCreating(false);
		}
	};

	return { isCreating, error, createData };
};

export default useCreateData;
