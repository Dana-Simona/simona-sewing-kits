import axios from 'axios';

import { useQuery } from '@tanstack/react-query';
import { Outfit, OutfitParser } from '@/models/interfaces/dbInterfaces/outfit';
import { TableNames } from '@/models/interfaces/dbInterfaces/tableNames';
import {
	ShopItemsBundle,
	ShopItemsBundleParser,
} from '@/models/interfaces/dbInterfaces/shopItemBundle';
import {
	SewingKitItem,
	SewingKitItemParser,
} from '@/models/interfaces/dbInterfaces/sewingKitItem';
import {
	OutfitLayer,
	OutfitLayersParser,
} from '@/models/interfaces/dbInterfaces/outfitLayers';
import {
	OutfitVariations,
	OutfitVariationsParser,
} from '@/models/interfaces/dbInterfaces/outfitVariations';

const useOutfitForBundles = (outfitId: string) => {
	return useQuery<ShopItemsBundle[], Error>({
		queryKey: ['outfit-for-bundles', outfitId],
		queryFn: async () => {
			const outfitLayersResponse = await axios.post('/api/db-get', {
				table: TableNames.OUTFIT_LAYERS,
				where: { [OutfitLayersParser.OUTFIT_ID]: outfitId },
			});

			const variantIds = (outfitLayersResponse.data as OutfitLayer[]).map(
				(layer) => layer[OutfitLayersParser.VARIATION_ID]
			);

			const variationsResponse = await axios.post('/api/db-get', {
				table: TableNames.OUTFIT_VARIATIONS,
				where: {
					[OutfitVariationsParser.ID]: variantIds,
				},
			});

			const kitIds = (variationsResponse.data as OutfitVariations[]).map(
				(variant) => variant[OutfitVariationsParser.ITEM_ID]
			);

			const bundlesResponse = await axios.post('/api/db-get', {
				table: TableNames.SHOP_ITEM_BUNDLES,
				where: {
					[ShopItemsBundleParser.ITEM_IDS_PER_COLOR]: {
						$overlap: kitIds,
					},
				},
			});

			return bundlesResponse.data;
		},
		staleTime: 10 * 60 * 1000,
	});
};

export default useOutfitForBundles;
