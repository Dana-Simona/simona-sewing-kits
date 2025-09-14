import axios from 'axios';

import { useQuery } from '@tanstack/react-query';
import { Outfit } from '@/models/interfaces/dbInterfaces/outfit';
import { TableNames } from '@/models/interfaces/dbInterfaces/tableNames';
import { ShopItemsBundleParser } from '@/models/interfaces/dbInterfaces/shopItemBundle';
import {
	SewingKitItem,
	SewingKitItemParser,
} from '@/models/interfaces/dbInterfaces/sewingKitItem';

const useKitIdForBundle = (kitId: string) => {
	return useQuery<Outfit[], Error>({
		queryKey: ['kit-for-bundle', kitId],
		queryFn: async () => {
			const kitResponse = await axios.post('/api/db-get', {
				table: TableNames.SEWING_KIT_ITEMS,
				where: { [SewingKitItemParser.ID]: kitId },
			});

			const bundleResponse = await axios.post('/api/db-get', {
				table: TableNames.SHOP_ITEM_BUNDLES,
				where: {
					[ShopItemsBundleParser.ID]: (
						kitResponse.data as SewingKitItem
					)[SewingKitItemParser.BUNDLE_ID],
				},
			});

			return bundleResponse.data;
		},
		staleTime: 10 * 60 * 1000,
	});
};

export default useKitIdForBundle;
