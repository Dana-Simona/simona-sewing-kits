import axios from 'axios';
import { useState } from 'react';

import { TableNames } from '../../interfaces/tableNames';

interface UpdateResult {
	isUpdating: boolean;
	error: Error | null;
	updateData: (where: Record<string, any>, updateFields: Record<string, any>) => Promise<void>;
}

const useUpdateData = (inTable: TableNames): UpdateResult => {
	const [isUpdating, setIsUpdating] = useState<boolean>(false);
	const [error, setError] = useState<Error | null>(null);

	const updateData = async (where: Record<string, any>, updateFields: Record<string, any | ((prev: any) => any)>) => {
		setIsUpdating(true);
		try {
			await axios.put('/api/db-update', {
				table: inTable,
				where,
				updateFields,
			});
			setError(null);
		} catch (err) {
			setError(err as Error);
		} finally {
			setIsUpdating(false);
		}
	};

	return { isUpdating, error, updateData };
};

export default useUpdateData;
