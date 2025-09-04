import axios from 'axios';

import { useMutation, useQueryClient } from '@tanstack/react-query';

import { TableNames } from '../../interfaces/dbInterfaces/tableNames';

interface UseCreateDataResult {
	isCreating: boolean;
	error: Error | null;
	createData: (newRow: Record<string, any>) => Promise<any>;
	reset: () => void;
}

const useCreateData = (inTable: TableNames): UseCreateDataResult => {
	const queryClient = useQueryClient();

	const mutation = useMutation({
		mutationFn: async (newRow: Record<string, any>) => {
			const response = await axios.post('/api/db-create', {
				table: inTable,
				newRow,
			});
			return response.data;
		},
		onSuccess: (data) => {
			queryClient.invalidateQueries({
				queryKey: [inTable],
			});
		},
		onError: (error: Error) => {
			console.error('Create error:', error);
		},
	});

	return {
		isCreating: mutation.isPending,
		error: mutation.error,
		createData: mutation.mutateAsync,
		reset: mutation.reset,
	};
};

export default useCreateData;
