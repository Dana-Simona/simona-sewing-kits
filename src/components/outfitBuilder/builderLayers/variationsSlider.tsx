'use client';
import { Dispatch, SetStateAction } from 'react';

import { Layer } from '@/models/interfaces/layer';
import useGetData from '@/models/utils/db/useGetData';
import { Slider } from '@/components/ui/variationsSlider';
import { TableNames } from '@/models/interfaces/dbInterfaces/tableNames';
import {
	OutfitVariations,
	OutfitVariationsParser,
} from '@/models/interfaces/dbInterfaces/outfitVariations';

interface Props {
	activeLayer: Layer | undefined;
	setLayers: Dispatch<SetStateAction<Layer[]>>;
	setActiveLayer: Dispatch<SetStateAction<Layer | undefined>>;
}

const BuilderSlider: React.FC<Props> = ({
	activeLayer,
	setLayers,
	setActiveLayer,
}) => {
	const itemId = activeLayer?.itemId;

	const { data } = useGetData<OutfitVariations>(
		TableNames.OUTFIT_VARIATIONS,
		{
			where: { [OutfitVariationsParser.ITEM_ID]: itemId },
			enabled: !!activeLayer,
		}
	);

	const maxSteps = data.length - 1;
	const currentStep = data.findIndex(
		(variation) =>
			variation[OutfitVariationsParser.ID] === activeLayer?.variationId
	);

	const handleChange = (value: number[]) => {
		const updatedLayer: Layer | undefined = activeLayer && {
			...activeLayer,
			variationId: data[value[0]][OutfitVariationsParser.ID],
		};

		setActiveLayer(updatedLayer);

		setLayers((prev) =>
			prev.map((layer) =>
				layer.layerId === updatedLayer?.layerId ? updatedLayer : layer
			)
		);
	};

	return (
		<div className='absolute w-44 top-10 left-10 z-50'>
			{data.length > 1 && (
				<Slider
					max={maxSteps}
					onValueChange={handleChange}
					step={1}
					value={[currentStep]}
				/>
			)}
		</div>
	);
};

export default BuilderSlider;
