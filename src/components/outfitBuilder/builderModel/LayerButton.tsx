'use client';
import { X } from 'lucide-react';
import { differenceBy } from 'lodash';
import { Reorder } from 'framer-motion';
import { Dispatch, SetStateAction } from 'react';

import { cn } from '@/lib/utils';
import { Layer } from '@/models/interfaces/layer';
import { Button } from '@/commons/button/button';
import BuilderSlider from '../builderLayers/variationsSlider';

interface Props {
	layer: Layer;
	activeLayer: Layer | undefined;
	setActiveLayer: Dispatch<SetStateAction<Layer | undefined>>;
	setLayers: Dispatch<SetStateAction<Layer[]>>;
}

const LayerButton: React.FC<Props> = ({
	activeLayer,
	layer,
	setActiveLayer,
	setLayers,
}) => {
	const isActiveLayer = activeLayer?.layerId === layer?.layerId;

	const handleRemoveLayer = () => {
		setLayers((prev) => differenceBy(prev, [layer], 'layerId'));
		setActiveLayer(undefined);
	};

	return (
		<Reorder.Item
			value={layer}
			className='w-full flex justify-center items-center gap-2'
		>
			{isActiveLayer && (
				<Button
					className='justify-end flex p-2'
					variant='secondary'
					onClick={handleRemoveLayer}
				>
					<X />
				</Button>
			)}
			<Button
				className={cn(
					'bg-gray-300 rounded-full p-3 w-full',
					isActiveLayer && 'bg-gray-500'
				)}
				onClick={() => {
					setActiveLayer(layer);
				}}
			>
				<span className='w-full'>{layer.category} layer</span>
			</Button>
		</Reorder.Item>
	);
};

export default LayerButton;
