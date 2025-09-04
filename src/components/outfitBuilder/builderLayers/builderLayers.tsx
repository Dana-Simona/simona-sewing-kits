import { Dispatch, SetStateAction } from 'react';
import { Reorder } from 'framer-motion';

import { Layer } from '@/models/interfaces/layer';

import AddLayer from './addLayer';
import LayerButton from './LayerButton';
import { ResizablePanel } from '../../ui/resizable';

interface Props {
	activeLayer: Layer | undefined;
	setActiveLayer: Dispatch<SetStateAction<Layer | undefined>>;
	layers: Layer[];
	setLayers: Dispatch<SetStateAction<Layer[]>>;
}

const BuilderLayers: React.FC<Props> = ({
	activeLayer,
	setActiveLayer,
	layers,
	setLayers,
}) => {
	return (
		<ResizablePanel
			defaultSize={30}
			minSize={20}
			className='flex flex-col gap-10'
		>
			<Reorder.Group
				onReorder={setLayers}
				values={layers}
				className='flex flex-col bg-gray-100 gap-3 p-3'
			>
				{layers.map((layer) => (
					<LayerButton
						activeLayer={activeLayer}
						layer={layer}
						setActiveLayer={setActiveLayer}
						setLayers={setLayers}
						key={layer.layerId}
					/>
				))}
			</Reorder.Group>
			<AddLayer
				layers={layers}
				setLayers={setLayers}
				setActiveLayer={setActiveLayer}
			/>
		</ResizablePanel>
	);
};

export default BuilderLayers;
