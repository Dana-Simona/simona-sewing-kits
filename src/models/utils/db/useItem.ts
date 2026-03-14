import axios from 'axios';

import { Item, ItemParser } from '@/models/interfaces/dbInterfaces/item';
import { useQuery } from '@tanstack/react-query';
import { TableNames } from '@/models/interfaces/dbInterfaces/tableNames';

const useItem = (itemId?: string) => {
	return useQuery<Item, Error>({
		queryKey: ['item', itemId],
		queryFn: async () => {
			const response = await axios.post('/api/db-get', {
				table: TableNames.ITEMS,
				where: { [ItemParser.ID]: itemId },
			});

			if (response.data.length === 0) {
				throw new Error(`Item with ID ${itemId} not found`);
			}

			return response.data[0];
		},
		enabled: !!itemId,
		staleTime: 10 * 60 * 1000,
	});
};

export default useItem;
