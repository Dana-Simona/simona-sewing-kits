import axios from 'axios';

import { SewingKitItem } from '@/models/interfaces/dbInterfaces/sewingKitItem';
import { useQuery } from '@tanstack/react-query';

const useKit = (kitId?: string) => {
	return useQuery<SewingKitItem, Error>({
		queryKey: ['kit', kitId],
		queryFn: async () => {
			const response = await axios.post('/api/db-get', {
				table: 'sewing_kit_items',
				where: { id: kitId },
			});

			if (response.data.length === 0) {
				throw new Error(`Kit with ID ${kitId} not found`);
			}

			return response.data[0];
		},
		enabled: !!kitId,
		staleTime: 10 * 60 * 1000,
	});
};

export default useKit;
