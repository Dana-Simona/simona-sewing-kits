'use client';
import { Dispatch, SetStateAction } from 'react';

import { cn } from '@/lib/utils';
import { Layer } from '@/models/interfaces/layer';
import useGetData from '@/models/utils/db/useGetData';
import { TableNames } from '@/models/interfaces/dbInterfaces/tableNames';
import {
	SewingKitItem,
	SewingKitItemParser,
} from '@/models/interfaces/dbInterfaces/sewingKitItem';
import {
	OutfitVariations,
	OutfitVariationsParser,
} from '@/models/interfaces/dbInterfaces/outfitVariations';

interface Props {
	kit: SewingKitItem;
	activeLayer: Layer | undefined;
	setActiveLayer: Dispatch<SetStateAction<Layer | undefined>>;
	setLayers: Dispatch<SetStateAction<Layer[]>>;
}

const CatalogItem: React.FC<Props> = ({
	kit,
	setActiveLayer,
	activeLayer,
	setLayers,
}) => {
	const { data: outfitVariations } = useGetData<OutfitVariations>(
		TableNames.OUTFIT_VARIATIONS,
		{
			where: {
				[OutfitVariationsParser.ITEM_ID]: kit[SewingKitItemParser.ID],
			},
			returnFields: [OutfitVariationsParser.ID],
		}
	);

	const handleClickItem = () => {
		!outfitVariations.length &&
			console.log('DOES NOT HAVE A VARIATION RIGHT NOW');

		if (!!outfitVariations.length) {
			const updatedLayer: Layer | undefined = activeLayer && {
				...activeLayer,
				itemId: kit[SewingKitItemParser.ID],
				variationId: outfitVariations[0][OutfitVariationsParser.ID],
			};

			setActiveLayer(updatedLayer);

			setLayers((prev) =>
				prev.map((layer) =>
					layer.layerId === updatedLayer?.layerId
						? updatedLayer
						: layer
				)
			);
		}
	};

	return (
		<img
			className={cn('card', kit[SewingKitItemParser.ID] === activeLayer?.itemId && 'ring-4 shadow-lg')}
			src={kit[SewingKitItemParser.SRC]}
			key={kit[SewingKitItemParser.ID]}
			onClick={handleClickItem}
		/>
	);
};

export default CatalogItem;
