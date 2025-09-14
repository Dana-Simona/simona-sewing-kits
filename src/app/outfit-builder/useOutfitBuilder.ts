import { uniqueId } from 'lodash';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';

import useKit from '@/models/utils/db/useKit';
import { Layer } from '@/models/interfaces/layer';
import useGetData from '@/models/utils/db/useGetData';
import useOutfitForBundles from '@/models/utils/db/useOutfitForBundles';
import { TableNames } from '@/models/interfaces/dbInterfaces/tableNames';
import { garmentTypeToLayerTypeParser } from '@/models/enums/garmentTypes';
import { SewingKitItemParser } from '@/models/interfaces/dbInterfaces/sewingKitItem';
import {
	ShopItemsBundle,
	ShopItemsBundleParser,
} from '@/models/interfaces/dbInterfaces/shopItemBundle';
import {
	OutfitLayer,
	OutfitLayersParser,
} from '@/models/interfaces/dbInterfaces/outfitLayers';
import {
	OutfitVariations,
	OutfitVariationsParser,
} from '@/models/interfaces/dbInterfaces/outfitVariations';

const useOutfitBuilder = () => {
	const kitId = useParams()?.kitId?.[0];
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

	const { data: kitFromUrl } = useKit(kitId);
	const { data: bundleFromKit } = useGetData<ShopItemsBundle>(
		TableNames.SHOP_ITEM_BUNDLES,
		{
			where: {
				[ShopItemsBundleParser.ID]:
					kitFromUrl?.[SewingKitItemParser.BUNDLE_ID],
			},
			returnFields: [ShopItemsBundleParser.TAGS],
			enabled: !!kitFromUrl,
		}
	);

	const kitType =
		bundleFromKit[0]?.[ShopItemsBundleParser.TAGS]?.[
			ShopItemsBundleParser.TYPE
		];
	const kitFirstVariation =
		kitFromUrl?.[SewingKitItemParser.OUTFIT_VARIATIONS_IDS]?.[0];

	const defaultLayer: Layer | undefined =
		!!kitId && !!kitFirstVariation
			? {
					category: garmentTypeToLayerTypeParser(kitType),
					itemId: kitId,
					layerId: uniqueId(),
					variationId: kitFirstVariation,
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
					const correspondingKitId = outfitVariationFromUrl.find(
						(variation) =>
							variation[OutfitVariationsParser.ID] === variantId
					)?.[OutfitVariationsParser.ITEM_ID];

					const correspondingBundle = correspondingKitId
						? bundlesFromOutfitId?.find((bundle) =>
								bundle[
									ShopItemsBundleParser.ITEM_IDS_PER_COLOR
								]?.includes(correspondingKitId)
						  )
						: undefined;

					return {
						category: garmentTypeToLayerTypeParser(
							correspondingBundle?.[ShopItemsBundleParser.TAGS]?.[
								ShopItemsBundleParser.TYPE
							]
						),
						itemId: correspondingKitId || '',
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
