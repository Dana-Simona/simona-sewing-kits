import { uniqueId } from 'lodash';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';

import useItem from '@/models/utils/db/useItem';
import { Layer } from '@/models/interfaces/layer';
import useGetData from '@/models/utils/db/useGetData';
import useOutfitForBundles from '@/models/utils/db/useOutfitForBundles';
import { TableNames } from '@/models/interfaces/dbInterfaces/tableNames';
import { garmentTypeToLayerTypeParser } from '@/models/enums/garmentTypes';
import { ItemParser } from '@/models/interfaces/dbInterfaces/item';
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

const useOutfitBuilder = () => {
	const itemId = useParams()?.itemId?.[0];
	const outfitIdFromUrl = useParams()?.outfitId?.[0] as string;

	const { data: outfitLayersFromUrl } = useGetData<OutfitLayer>(
		TableNames.OUTFIT_LAYERS,
		{
			where: { [OutfitLayersParser.OUTFIT_ID]: outfitIdFromUrl },
			enabled: !!outfitIdFromUrl,
		}
	);

	const { data: bundlesFromOutfitId } = useOutfitForBundles(outfitIdFromUrl);

	const variationIdsFromUrl = outfitLayersFromUrl?.map(
		(outfit) => outfit[OutfitLayersParser.VARIATION_ID]
	);

	const { data: itemFromUrl } = useItem(itemId);
	const { data: bundleFromItem } = useGetData<Bundle>(
		TableNames.BUNDLES,
		{
			where: {
				[BundleParser.ID]:
					itemFromUrl?.[ItemParser.BUNDLE_ID],
			},
			returnFields: [BundleParser.TAGS],
			enabled: !!itemFromUrl,
		}
	);

	const itemType =
		bundleFromItem[0]?.[BundleParser.TAGS]?.[
			BundleParser.TYPE
		];
	const itemFirstVariation =
		itemFromUrl?.[ItemParser.OUTFIT_VARIATIONS_IDS]?.[0];

	const defaultLayer: Layer | undefined =
		!!itemId && !!itemFirstVariation
			? {
					category: garmentTypeToLayerTypeParser(itemType),
					itemId: itemId,
					layerId: uniqueId(),
					variationId: itemFirstVariation,
					zIndex: 1,
			  }
			: undefined;

	const [activeLayer, setActiveLayer] = useState<Layer | undefined>(
		defaultLayer
	);
	const [layers, setLayers] = useState<Layer[]>(
		defaultLayer ? [defaultLayer] : []
	);

	const { data: outfitVariationFromUrl, isLoading: isUrlVariationsLoading } =
		useGetData<OutfitVariations>(TableNames.OUTFIT_VARIATIONS, {
			where: { [OutfitVariationsParser.ID]: variationIdsFromUrl },
			returnFields: [
				OutfitVariationsParser.ID,
				OutfitVariationsParser.ITEM_ID,
			],
			enabled: !!variationIdsFromUrl,
		});

	useEffect(() => {
		if (outfitIdFromUrl) {
			const layersFromUrl = variationIdsFromUrl.map(
				(variantId, index) => {
					const correspondingItemId = outfitVariationFromUrl.find(
						(variation) =>
							variation[OutfitVariationsParser.ID] === variantId
					)?.[OutfitVariationsParser.ITEM_ID];

					const correspondingBundle = correspondingItemId
						? bundlesFromOutfitId?.find((bundle) =>
								bundle[
									BundleParser.ITEM_IDS_PER_COLOR
								]?.includes(correspondingItemId)
						  )
						: undefined;

					return {
						category: garmentTypeToLayerTypeParser(
							correspondingBundle?.[BundleParser.TAGS]?.[
								BundleParser.TYPE
							]
						),
						itemId: correspondingItemId || '',
						layerId: uniqueId(),
						zIndex: variationIdsFromUrl.length - index,
						variationId: variantId,
					};
				}
			);

			setLayers(layersFromUrl);
			setActiveLayer(layersFromUrl[0]);
		}
	}, [outfitIdFromUrl, isUrlVariationsLoading, bundlesFromOutfitId]);

	return {
		activeLayer,
		setActiveLayer,
		layers,
		setLayers,
		outfitIdFromUrl,
	};
};

export default useOutfitBuilder;
