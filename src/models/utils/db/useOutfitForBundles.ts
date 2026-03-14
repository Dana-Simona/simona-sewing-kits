import axios from 'axios';

import { useQuery } from '@tanstack/react-query';
import { TableNames } from '@/models/interfaces/dbInterfaces/tableNames';
import {
	Bundle,
	BundleParser,
} from '@/models/interfaces/dbInterfaces/bundle';
import {
	OutfitLayer,
	OutfitLayersParser,
} from '@/models/interfaces/dbInterfaces/outfitLayers';
import {
	OutfitVariations,
	OutfitVariationsParser,
} from '@/models/interfaces/dbInterfaces/outfitVariations';

const useOutfitForBundles = (outfitId: string) => {
	return useQuery<Bundle[], Error>({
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

			const itemIds = (variationsResponse.data as OutfitVariations[]).map(
				(variant) => variant[OutfitVariationsParser.ITEM_ID]
			);

			const bundlesResponse = await axios.post('/api/db-get', {
				table: TableNames.BUNDLES,
				where: {
					[BundleParser.ITEM_IDS_PER_COLOR]: {
						$overlap: itemIds,
					},
				},
			});

			return bundlesResponse.data;
		},
		staleTime: 10 * 60 * 1000,
	});
};

export default useOutfitForBundles;
