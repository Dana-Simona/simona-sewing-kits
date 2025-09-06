import { Dispatch, SetStateAction } from 'react';

import { Layer } from '@/models/interfaces/layer';

import { ResizablePanel } from '../../ui/resizable';
import BuilderSlider from '../builderLayers/variationsSlider';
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
	return (
		<ResizablePanel
			defaultSize={40}
			minSize={37}
			className='flex justify-center items-center relative'
		>
			<img
				src='/outfits/model.png'
				className='h-full object-cover'
			/>
			{layers.map((layer) => (
				<ModelLayer
					layer={layer}
					key={layer.layerId}
				/>
			))}
			<BuilderSlider
				activeLayer={activeLayer}
				setActiveLayer={setActiveLayer}
				setLayers={setLayers}
			/>
		</ResizablePanel>
	);
};

export default BuilderModel;
