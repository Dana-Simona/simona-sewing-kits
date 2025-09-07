import axios from 'axios';

import { useQuery } from '@tanstack/react-query';
import {
	ShopItemsBundle,
	ShopItemsBundleParser,
} from '@/models/interfaces/dbInterfaces/shopItemBundle';
import { TableNames } from '@/models/interfaces/dbInterfaces/tableNames';

const useBundle = (bundleId?: string) => {
	return useQuery<ShopItemsBundle, Error>({
		queryKey: ['bundle', bundleId],
		queryFn: async () => {
			const response = await axios.post('/api/db-get', {
				table: TableNames.SHOP_ITEM_BUNDLES,
				where: { [ShopItemsBundleParser.ID]: bundleId },
			});

			if (response.data.length === 0) {
				throw new Error(`Bundle with ID ${bundleId} not found`);
			}

			return response.data[0];
		},
		enabled: !!bundleId,
		staleTime: 10 * 60 * 1000,
	});
};

export default useBundle;
