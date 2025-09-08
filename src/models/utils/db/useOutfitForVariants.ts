import axios from 'axios';

import { useQuery } from '@tanstack/react-query';
import { TableNames } from '@/models/interfaces/dbInterfaces/tableNames';
import {
	OutfitLayer,
	OutfitLayersParser,
} from '@/models/interfaces/dbInterfaces/outfitLayers';
import {
	OutfitVariations,
	OutfitVariationsParser,
} from '@/models/interfaces/dbInterfaces/outfitVariations';

const useOutfitForVariants = (outfitId: string) => {
	return useQuery<OutfitVariations[], Error>({
		queryKey: ['outfit', outfitId],
		queryFn: async () => {
			const layersResponse = await axios.post('/api/db-get', {
				table: TableNames.OUTFIT_LAYERS,
				where: { [OutfitLayersParser.OUTFIT_ID]: outfitId },
			});

			const variationIds = (layersResponse.data as OutfitLayer[]).map(
				(layer) => layer[OutfitLayersParser.VARIATION_ID]
			);

			const variationsResponse = await axios.post('/api/db-get', {
				table: TableNames.OUTFIT_VARIATIONS,
				where: {
					[OutfitVariationsParser.ID]: variationIds,
				},
			});

			if (
				layersResponse.data.length === 0 ||
				variationsResponse.data.length === 0
			) {
				throw new Error(`Outfit with ID ${outfitId} not found`);
			}

			return variationsResponse.data;
		},
		enabled: !!outfitId,
		staleTime: 10 * 60 * 1000,
	});
};

export default useOutfitForVariants;
