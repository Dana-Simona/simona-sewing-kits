import { uniqueId } from 'lodash';
import { Plus } from 'lucide-react';
import { Dispatch, SetStateAction, useRef } from 'react';

import { Button } from '@/commons/button/button';
import { Layer } from '@/models/interfaces/layer';
import { LayerType } from '@/models/enums/garmentTypes';
import layerIcons from '@/models/utils/commonFunctions/layerTypeIcons';
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogTitle,
	DialogTrigger,
} from '@/components/ui/dialog';

interface Props {
	layers: Layer[];
	setLayers: Dispatch<SetStateAction<Layer[]>>;
	setActiveLayer: Dispatch<SetStateAction<Layer | undefined>>;
}

const AddLayer: React.FC<Props> = ({ setLayers, layers, setActiveLayer }) => {
	const closeRef = useRef<HTMLButtonElement>(null);

	const handleLayerCreation = (layerType: LayerType) => {
		const lastLayer = layers[layers.length - 1];
		const newLayer: Layer = {
			layerId: uniqueId(),
			category: layerType,
			itemId: null,
			variationId: null,
			zIndex: lastLayer?.zIndex - 1 || 10,
		};
		setLayers((prev) => [...prev, newLayer]);
		setActiveLayer(newLayer);
		closeRef.current?.click();
	};

	return (
		<Dialog>
			<DialogTrigger className='bg-primary-color rounded-full p-3 text-white w-fit'>
				<Plus />
			</DialogTrigger>
			<DialogContent aria-describedby={undefined}>
				<DialogClose ref={closeRef} />
				<DialogTitle>Create layer</DialogTitle>
				{Object.values(LayerType).map((type) => (
					<Button
						variant='secondary'
						className='justify-between'
						onClick={() => handleLayerCreation(type)}
						key={type}
					>
						<Plus />
						<span>{type}</span>
						{layerIcons(type)}
					</Button>
				))}
			</DialogContent>
		</Dialog>
	);
};

export default AddLayer;
