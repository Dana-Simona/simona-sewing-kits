import axios from 'axios';
import {
	Item,
	ItemParser,
} from '@/models/interfaces/dbInterfaces/item';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { TableNames } from '@/models/interfaces/dbInterfaces/tableNames';
import {
	Bundle,
	BundleParser,
} from '@/models/interfaces/dbInterfaces/bundle';

interface BundleWithKits {
	bundle: Bundle | null;
	items: Item[];
}

interface UseBundleWithKitsResult {
	data: BundleWithKits;
	isLoading: boolean;
	isError: boolean;
	error: Error | null;
	refetch: () => Promise<any>;
}

const useBundleWithItems = (
	bundleId?: string,
	itemId?: string
): UseBundleWithKitsResult => {
	const queryClient = useQueryClient();

	const { data, isLoading, isError, error, refetch } = useQuery<
		BundleWithKits,
		Error
	>({
		queryKey: ['bundle-with-kits', bundleId, itemId],
		queryFn: async (): Promise<BundleWithKits> => {
			let targetBundleId = bundleId;

			if (itemId && !bundleId) {
				const kitResponse = await axios.post('/api/db-get', {
					table: TableNames.ITEMS,
					where: { [ItemParser.ID]: itemId },
				});

				const items = kitResponse.data || [];
				if (items.length === 0) {
					throw new Error(`Kit with ID ${itemId} not found`);
				}

				targetBundleId = items[0].bundle_id;
			}

			if (!targetBundleId) {
				throw new Error('Either bundleId or kitId must be provided');
			}

			const cachedBundle = queryClient.getQueryData<Bundle>([
				'bundle',
				targetBundleId,
			]);

			const cachedKits = queryClient.getQueryData<Item[]>([
				'kits-for-bundle',
				targetBundleId,
			]);

			let bundle: Bundle | null = null;
			let items: Item[] = [];

			if (cachedBundle) {
				bundle = cachedBundle;
			} else {
				const bundleResponse = await axios.post('/api/db-get', {
					table: TableNames.BUNDLES,
					where: { [BundleParser.ID]: targetBundleId },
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
				items = cachedKits;
			} else {
				const kitsResponse = await axios.post('/api/db-get', {
					table: TableNames.ITEMS,
					where: { [ItemParser.BUNDLE_ID]: targetBundleId },
				});

				items = kitsResponse.data || [];
				queryClient.setQueryData(
					['kits-for-bundle', targetBundleId],
					items
				);
			}

			return { bundle, items };
		},
		enabled: !!bundleId || !!itemId,
		staleTime: 10 * 60 * 1000,
	});

	return {
		data: data || { bundle: null, items: [] },
		isLoading,
		isError,
		error,
		refetch,
	};
};

export default useBundleWithItems;
