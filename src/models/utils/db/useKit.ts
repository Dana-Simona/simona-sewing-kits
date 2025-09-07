import axios from 'axios';

import { SewingKitItem, SewingKitItemParser } from '@/models/interfaces/dbInterfaces/sewingKitItem';
import { useQuery } from '@tanstack/react-query';
import { TableNames } from '@/models/interfaces/dbInterfaces/tableNames';

const useKit = (kitId?: string) => {
	return useQuery<SewingKitItem, Error>({
		queryKey: ['kit', kitId],
		queryFn: async () => {
			const response = await axios.post('/api/db-get', {
				table: TableNames.SEWING_KIT_ITEMS,
				where: { [SewingKitItemParser.ID]: kitId },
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
