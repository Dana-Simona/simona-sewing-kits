import axios from 'axios';

import { useMutation, useQueryClient } from '@tanstack/react-query';

import { TableNames } from '../../interfaces/dbInterfaces/tableNames';

interface UpdateOptions {
	where: Record<string, any>;
	updateFields: Record<string, any | ((prev: any) => any)>;
}

interface UseUpdateDataResult {
	isUpdating: boolean;
	error: Error | null;
	updateData: (options: UpdateOptions) => Promise<void>;
	reset: () => void;
}

const useUpdateData = (inTable: TableNames): UseUpdateDataResult => {
	const queryClient = useQueryClient();

	const mutation = useMutation({
		mutationFn: async ({ where, updateFields }: UpdateOptions) => {
			const response = await axios.put('/api/db-update', {
				table: inTable,
				where,
				updateFields,
			});
			return response.data;
		},
		onSuccess: (data, variables) => {
			queryClient.invalidateQueries({
				queryKey: [inTable, variables.where],
			});

			queryClient.invalidateQueries({
				queryKey: [inTable],
			});
		},
		onError: (error: Error) => {
			console.error('Update error:', error);
		},
	});

	return {
		isUpdating: mutation.isPending,
		error: mutation.error,
		updateData: async (options: UpdateOptions) => {
			await mutation.mutateAsync(options);
		},
		reset: mutation.reset,
	};
};

export default useUpdateData;
