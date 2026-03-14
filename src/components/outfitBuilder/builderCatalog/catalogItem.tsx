'use client';
import { Dispatch, SetStateAction } from 'react';

import { cn } from '@/lib/utils';
import { Layer } from '@/models/interfaces/layer';
import { TableNames } from '@/models/interfaces/dbInterfaces/tableNames';
import {
	Item,
	ItemParser,
} from '@/models/interfaces/dbInterfaces/item';
import {
	OutfitVariations,
	OutfitVariationsParser,
} from '@/models/interfaces/dbInterfaces/outfitVariations';
import useManualGetData from '@/models/utils/db/useManualGetData';

interface Props {
	item: Item;
	activeLayer: Layer | undefined;
	setActiveLayer: Dispatch<SetStateAction<Layer | undefined>>;
	setLayers: Dispatch<SetStateAction<Layer[]>>;
	onClick?: () => void;
}

const CatalogItem: React.FC<Props> = ({
	item,
	setActiveLayer,
	activeLayer,
	setLayers,
	onClick,
}) => {
	const { getData } = useManualGetData<OutfitVariations>(
		TableNames.OUTFIT_VARIATIONS
	);

	const handleClickItem = async () => {
		const outfitVariations = await getData({
			where: {
				[OutfitVariationsParser.ITEM_ID]: item[ItemParser.ID],
			},
			returnFields: [OutfitVariationsParser.ID],
		});

		!outfitVariations.length &&
			console.log('DOES NOT HAVE A VARIATION RIGHT NOW');

		const updatedLayer: Layer | undefined = activeLayer && {
			...activeLayer,
			itemId: item[ItemParser.ID],
			variationId:
				outfitVariations[0]?.[OutfitVariationsParser.ID] || null,
		};

		setActiveLayer(updatedLayer);

		setLayers((prev) =>
			prev.map((layer) =>
				layer.layerId === updatedLayer?.layerId ? updatedLayer : layer
			)
		);
		onClick && onClick();
	};

	return (
		<img
			className={cn(
				'card',
				item[ItemParser.ID] === activeLayer?.itemId &&
					'ring-4 shadow-lg'
			)}
			src={item[ItemParser.SRC]}
			key={item[ItemParser.ID]}
			onClick={handleClickItem}
		/>
	);
};

export default CatalogItem;
