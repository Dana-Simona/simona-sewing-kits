import axios from 'axios';
import {
	SewingKitItem,
	SewingKitItemParser,
} from '@/models/interfaces/dbInterfaces/sewingKitItem';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { TableNames } from '@/models/interfaces/dbInterfaces/tableNames';
import {
	ShopItemsBundle,
	ShopItemsBundleParser,
} from '@/models/interfaces/dbInterfaces/shopItemBundle';

interface BundleWithKits {
	bundle: ShopItemsBundle | null;
	kits: SewingKitItem[];
}

interface UseBundleWithKitsResult {
	data: BundleWithKits;
	isLoading: boolean;
	isError: boolean;
	error: Error | null;
	refetch: () => Promise<any>;
}

const useBundleWithKits = (
	bundleId?: string,
	kitId?: string
): UseBundleWithKitsResult => {
	const queryClient = useQueryClient();

	const { data, isLoading, isError, error, refetch } = useQuery<
		BundleWithKits,
		Error
	>({
		queryKey: ['bundle-with-kits', bundleId, kitId],
		queryFn: async (): Promise<BundleWithKits> => {
			let targetBundleId = bundleId;

			if (kitId && !bundleId) {
				const kitResponse = await axios.post('/api/db-get', {
					table: TableNames.SEWING_KIT_ITEMS,
					where: { [SewingKitItemParser.ID]: kitId },
				});

				const kits = kitResponse.data || [];
				if (kits.length === 0) {
					throw new Error(`Kit with ID ${kitId} not found`);
				}

				targetBundleId = kits[0].bundle_id;
			}

			if (!targetBundleId) {
				throw new Error('Either bundleId or kitId must be provided');
			}

			const cachedBundle = queryClient.getQueryData<ShopItemsBundle>([
				'bundle',
				targetBundleId,
			]);

			const cachedKits = queryClient.getQueryData<SewingKitItem[]>([
				'kits-for-bundle',
				targetBundleId,
			]);

			let bundle: ShopItemsBundle | null = null;
			let kits: SewingKitItem[] = [];

			if (cachedBundle) {
				bundle = cachedBundle;
			} else {
				const bundleResponse = await axios.post('/api/db-get', {
					table: TableNames.SHOP_ITEM_BUNDLES,
					where: { [ShopItemsBundleParser.ID]: targetBundleId },
				});

				const bundles = bundleResponse.data || [];
				if (bundles.length === 0) {
					throw new Error(
						`Bundle with ID ${targetBundleId} not found`
					);
				}

				bundle = bundles[0];
				queryClient.setQueryData(['bundle', targetBundleId], bundle);
			}

			if (cachedKits) {
				kits = cachedKits;
			} else {
				const kitsResponse = await axios.post('/api/db-get', {
					table: TableNames.SEWING_KIT_ITEMS,
					where: { [SewingKitItemParser.BUNDLE_ID]: targetBundleId },
				});

				kits = kitsResponse.data || [];
				queryClient.setQueryData(
					['kits-for-bundle', targetBundleId],
					kits
				);
			}

			return { bundle, kits };
		},
		enabled: !!bundleId || !!kitId,
		staleTime: 10 * 60 * 1000,
	});

	return {
		data: data || { bundle: null, kits: [] },
		isLoading,
		isError,
		error,
		refetch,
	};
};

export default useBundleWithKits;
