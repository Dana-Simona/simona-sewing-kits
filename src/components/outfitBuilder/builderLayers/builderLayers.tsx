import { Dispatch, SetStateAction } from 'react';
import { Reorder } from 'framer-motion';

import { Layer } from '@/models/interfaces/layer';

import AddLayer from './addLayer';
import SaveOutfit from './saveOutfit';
import LayerButton from '../builderModel/LayerButton';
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
	const handleReorder = (newOrder: Layer[]) => {
		const numOfLayers = newOrder.length;
		setLayers(
			newOrder.map((layer, index) => ({
				...layer,
				zIndex: numOfLayers - index,
			}))
		);
	};

	return (
		<ResizablePanel
			defaultSize={30}
			minSize={20}
			className='flex flex-col gap-10'
		>
			<Reorder.Group
				onReorder={handleReorder}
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
			<SaveOutfit
				layers={layers}
			/>
		</ResizablePanel>
	);
};

export default BuilderLayers;
