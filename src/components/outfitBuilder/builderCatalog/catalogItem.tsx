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
import useManualGetData from '@/models/utils/db/useManualGetData';

interface Props {
	kit: SewingKitItem;
	activeLayer: Layer | undefined;
	setActiveLayer: Dispatch<SetStateAction<Layer | undefined>>;
	setLayers: Dispatch<SetStateAction<Layer[]>>;
	onClick?: () => void;
}

const CatalogItem: React.FC<Props> = ({
	kit,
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
				[OutfitVariationsParser.ITEM_ID]: kit[SewingKitItemParser.ID],
			},
			returnFields: [OutfitVariationsParser.ID],
		});

		!outfitVariations.length &&
			console.log('DOES NOT HAVE A VARIATION RIGHT NOW');

		const updatedLayer: Layer | undefined = activeLayer && {
			...activeLayer,
			itemId: kit[SewingKitItemParser.ID],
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
				kit[SewingKitItemParser.ID] === activeLayer?.itemId &&
					'ring-4 shadow-lg'
			)}
			src={kit[SewingKitItemParser.SRC]}
			key={kit[SewingKitItemParser.ID]}
			onClick={handleClickItem}
		/>
	);
};

export default CatalogItem;
