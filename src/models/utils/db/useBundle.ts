import axios from 'axios';

import { useQuery } from '@tanstack/react-query';
import { ShopItemsBundle } from '@/models/interfaces/dbInterfaces/shopItemBundle';

const useBundle = (bundleId?: string) => {
	return useQuery<ShopItemsBundle, Error>({
		queryKey: ['bundle', bundleId],
		queryFn: async () => {
			const response = await axios.post('/api/db-get', {
				table: 'shop_item_bundles',
				where: { id: bundleId },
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
