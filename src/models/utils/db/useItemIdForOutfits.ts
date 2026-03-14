import axios from 'axios';

import { useQuery } from '@tanstack/react-query';
import { TableNames } from '@/models/interfaces/dbInterfaces/tableNames';
import { Outfit, OutfitParser } from '@/models/interfaces/dbInterfaces/outfit';
import {
	OutfitLayer,
	OutfitLayersParser,
} from '@/models/interfaces/dbInterfaces/outfitLayers';
import {
	OutfitVariations,
	OutfitVariationsParser,
} from '@/models/interfaces/dbInterfaces/outfitVariations';

const useItemIdsForOutfits = (itemIds: string[]) => {
	return useQuery<Outfit[], Error>({
		queryKey: ['kit-for-outfit', itemIds],
		queryFn: async () => {
			const variantsResponse = await axios.post('/api/db-get', {
				table: TableNames.OUTFIT_VARIATIONS,
				where: { [OutfitVariationsParser.ITEM_ID]: itemIds },
			});

			const variationIds = (
				variantsResponse.data as OutfitVariations[]
			).map((variant) => variant[OutfitVariationsParser.ID]);

			const layersResponse = await axios.post('/api/db-get', {
				table: TableNames.OUTFIT_LAYERS,
				where: {
					[OutfitLayersParser.VARIATION_ID]: variationIds,
				},
			});

			const outfitIds = (layersResponse.data as OutfitLayer[]).map(
				(layer) => layer[OutfitLayersParser.OUTFIT_ID]
			);

			const outfitResponse = await axios.post('/api/db-get', {
				table: TableNames.OUTFITS,
				where: {
					[OutfitParser.ID]: outfitIds,
				},
			});

			if (outfitResponse.data.length === 0) {
				throw new Error(`Fetching outfits from the kit ids failed`);
			}

			return outfitResponse.data;
		},
		staleTime: 10 * 60 * 1000,
	});
};

export default useItemIdsForOutfits;
