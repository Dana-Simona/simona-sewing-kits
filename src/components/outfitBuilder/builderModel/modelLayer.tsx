'use client';
import { Layer } from '@/models/interfaces/layer';
import useGetData from '@/models/utils/db/useGetData';
import { TableNames } from '@/models/interfaces/dbInterfaces/tableNames';
import {
	OutfitVariations,
	OutfitVariationsParser,
} from '@/models/interfaces/dbInterfaces/outfitVariations';

interface Props {
	layer: Layer;
}

const ModelLayer: React.FC<Props> = ({ layer }) => {
	const { data: variations } = useGetData<OutfitVariations>(
		TableNames.OUTFIT_VARIATIONS,
		{
			where: { [OutfitVariationsParser.ID]: layer.variationId },
			enabled: !!layer,
		}
	);

	return (
		<div>
			{!!variations.length && (
				<img
					src={
						variations[0]?.[OutfitVariationsParser.PNG_SRC] ||
						'not found'
					}
					className='absolute w-72'
					key={layer.layerId}
					style={{
						zIndex: layer.zIndex,
						top: variations[0]?.[OutfitVariationsParser.Y],
						left: variations[0]?.[OutfitVariationsParser.X],
					}}
				/>
			)}
		</div>
	);
};

export default ModelLayer;
