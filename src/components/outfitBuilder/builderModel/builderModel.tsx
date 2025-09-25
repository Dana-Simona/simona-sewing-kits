import { Dispatch, SetStateAction, useRef } from 'react';

import { Layer } from '@/models/interfaces/layer';

import { ResizablePanel } from '../../ui/resizable';
import VariationsSlider from '../builderLayers/variationsSlider/variationsSlider';
import ModelLayer from './modelLayer';

interface Props {
	layers: Layer[];
	activeLayer: Layer | undefined;
	setLayers: Dispatch<SetStateAction<Layer[]>>;
	setActiveLayer: Dispatch<SetStateAction<Layer | undefined>>;
}

const BuilderModel: React.FC<Props> = ({
	layers,
	activeLayer,
	setLayers,
	setActiveLayer,
}) => {
	const containerRef = useRef(null);
	return (
		<ResizablePanel
			defaultSize={40}
			minSize={37}
			className='flex justify-center items-center relative'
		>
			<div
				className='relative h-full'
				ref={containerRef}
			>
				<img
					src='/outfits/model.png'
					className='h-full object-cover'
				/>
				{layers.map((layer) => (
					<ModelLayer
						layer={layer}
						isActive={layer.layerId === activeLayer?.layerId}
						containerRef={containerRef}
						key={layer.layerId}
					/>
				))}
			</div>
			<VariationsSlider
				activeLayer={activeLayer}
				setActiveLayer={setActiveLayer}
				setLayers={setLayers}
			/>
		</ResizablePanel>
	);
};

export default BuilderModel;
