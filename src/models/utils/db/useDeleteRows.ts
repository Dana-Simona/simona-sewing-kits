import axios from 'axios';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { TableNames } from '../../interfaces/dbInterfaces/tableNames';

interface UseDeleteRowsResult {
	isDeleting: boolean;
	error: Error | null;
	deleteRows: (options: { where: Record<string, any> }) => Promise<any>;
	reset: () => void;
	isSuccess: boolean;
}

const useDeleteRows = (inTable: TableNames): UseDeleteRowsResult => {
	const queryClient = useQueryClient();

	const mutation = useMutation({
		mutationFn: async (options: { where: Record<string, any> }) => {
			const response = await axios.post('/api/db-delete', {
				table: inTable,
				filters: options.where,
			});

			return response.data;
		},
		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: [inTable],
			});
		},
		onError: (error: Error) => {
			console.error('Delete error:', error);
		},
	});

	return {
		isDeleting: mutation.isPending,
		error: mutation.error,
		deleteRows: mutation.mutateAsync,
		reset: mutation.reset,
		isSuccess: mutation.isSuccess,
	};
};

export default useDeleteRows;
