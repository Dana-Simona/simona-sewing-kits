'use client';
import { Dispatch, SetStateAction } from 'react';

import { Layer } from '@/models/interfaces/layer';
import useGetData from '@/models/utils/db/useGetData';
import { TableNames } from '@/models/interfaces/dbInterfaces/tableNames';
import {
	OutfitVariations,
	OutfitVariationsParser,
} from '@/models/interfaces/dbInterfaces/outfitVariations';

interface UseBuilderSliderResult {
	data: OutfitVariations[];
	currentStep: number;
	handleChange: (value: number[]) => void;
}

interface UseBuilderSliderProps {
	activeLayer: Layer | undefined;
	setLayers: Dispatch<SetStateAction<Layer[]>>;
	setActiveLayer: Dispatch<SetStateAction<Layer | undefined>>;
}

export const useVariationsSlider = ({
	activeLayer,
	setLayers,
	setActiveLayer,
}: UseBuilderSliderProps): UseBuilderSliderResult => {
	const itemId = activeLayer?.itemId;

	const { data } = useGetData<OutfitVariations>(
		TableNames.OUTFIT_VARIATIONS,
		{
			where: { [OutfitVariationsParser.ITEM_ID]: itemId },
			enabled: !!activeLayer,
		}
	);

	const sortedData = data.sort();
	const currentStep = sortedData.findIndex(
		(variation) =>
			variation[OutfitVariationsParser.ID] === activeLayer?.variationId
	);

	const handleChange = (value: number[]) => {
		const updatedLayer: Layer | undefined = activeLayer && {
			...activeLayer,
			variationId: sortedData?.[value?.[0]]?.[OutfitVariationsParser.ID],
		};

		setActiveLayer(updatedLayer);

		setLayers((prev) =>
			prev.map((layer) =>
				layer.layerId === updatedLayer?.layerId ? updatedLayer : layer
			)
		);
	};

	return { data: sortedData, currentStep, handleChange };
};
