'use client';
import { Dispatch, SetStateAction } from 'react';

import { Layer } from '@/models/interfaces/layer';
import {
	SewingKitItem,
	SewingKitItemParser,
} from '@/models/interfaces/dbInterfaces/sewingKitItem';
import useGetData from '@/models/utils/db/useGetData';
import { TableNames } from '@/models/interfaces/dbInterfaces/tableNames';
import {
	OutfitVariations,
	OutfitVariationsParser,
} from '@/models/interfaces/dbInterfaces/outfitVariations';

interface Props {
	kit: SewingKitItem;
	activeLayer: Layer | undefined;
	setActiveLayer: Dispatch<SetStateAction<Layer | undefined>>;
}

const CatalogItem: React.FC<Props> = ({ kit, setActiveLayer, activeLayer }) => {
	const { data: outfitVariations } = useGetData<OutfitVariations>(
		TableNames.OUTFIT_VARIATIONS,
		{
			where: {
				[OutfitVariationsParser.ITEM_ID]: kit[SewingKitItemParser.ID],
			},
			enabled: activeLayer?.itemId === kit[SewingKitItemParser.ID],
		}
	);

	return (
		<img
			className='card'
			src={kit[SewingKitItemParser.SRC]}
			key={kit[SewingKitItemParser.ID]}
			onClick={() =>
				setActiveLayer(
					(prev) =>
						prev && {
							...prev,
							itemId: kit[SewingKitItemParser.ID],
							variationId:
								outfitVariations[0][OutfitVariationsParser.ID],
							src: outfitVariations[0][
								OutfitVariationsParser.PNG_SRC
							],
							x: outfitVariations[0][OutfitVariationsParser.X],
							y: outfitVariations[0][OutfitVariationsParser.Y],
						}
				)
			}
		/>
	);
};

export default CatalogItem;
