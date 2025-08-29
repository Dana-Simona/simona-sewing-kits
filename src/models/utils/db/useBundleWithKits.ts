import axios from 'axios';
import { SewingKitItem } from '@/models/interfaces/sewingKitItem';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { ShopItemsBundle } from '@/models/interfaces/shopItemBundle';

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

			// If we have kitId but no bundleId, find the bundle from the kit
			if (kitId && !bundleId) {
				const kitResponse = await axios.post('/api/db-get', {
					table: 'sewing_kit_items',
					where: { id: kitId },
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

			// Check cache for bundle and kits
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

			// Fetch bundle if not in cache
			if (cachedBundle) {
				bundle = cachedBundle;
			} else {
				const bundleResponse = await axios.post('/api/db-get', {
					table: 'shop_item_bundles',
					where: { id: targetBundleId },
				});

				const bundles = bundleResponse.data || [];
				if (bundles.length === 0) {
					throw new Error(
						`Bundle with ID ${targetBundleId} not found`
					);
				}

				bundle = bundles[0];
				// Cache the bundle
				queryClient.setQueryData(['bundle', targetBundleId], bundle);
			}

			// Fetch kits if not in cache
			if (cachedKits) {
				kits = cachedKits;
			} else {
				const kitsResponse = await axios.post('/api/db-get', {
					table: 'sewing_kit_items',
					where: { bundle_id: targetBundleId },
				});

				kits = kitsResponse.data || [];
				// Cache the kits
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

	// Ensure data is never undefined
	return {
		data: data || { bundle: null, kits: [] },
		isLoading,
		isError,
		error,
		refetch,
	};
};

export default useBundleWithKits;
