import axios from 'axios';

import { useQuery } from '@tanstack/react-query';
import { Outfit } from '@/models/interfaces/dbInterfaces/outfit';
import { TableNames } from '@/models/interfaces/dbInterfaces/tableNames';
import { BundleParser } from '@/models/interfaces/dbInterfaces/bundle';
import {
	Item,
	ItemParser,
} from '@/models/interfaces/dbInterfaces/item';

const useItemIdForBundle = (itemId: string) => {
	return useQuery<Outfit[], Error>({
		queryKey: ['item-for-bundle', itemId],
		queryFn: async () => {
			const itemResponse = await axios.post('/api/db-get', {
				table: TableNames.ITEMS,
				where: { [ItemParser.ID]: itemId },
			});

			const bundleResponse = await axios.post('/api/db-get', {
				table: TableNames.BUNDLES,
				where: {
					[BundleParser.ID]: (
						itemResponse.data as Item
					)[ItemParser.BUNDLE_ID],
				},
			});

			return bundleResponse.data;
		},
		staleTime: 10 * 60 * 1000,
	});
};

export default useItemIdForBundle;
