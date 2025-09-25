'use client';

import useOutfitBuilder from '@/app/outfit-builder/useOutfitBuilder';
import {
	ResizableHandle,
	ResizablePanelGroup,
} from '@/components/ui/resizable';

import BuilderModel from './builderModel/builderModel';
import BuilderLayers from './builderLayers/builderLayers';
import BuilderCatalog from './builderCatalog/builderCatalog';

const OutfitBuilder: React.FC = () => {
	const { activeLayer, setActiveLayer, layers, setLayers } =
		useOutfitBuilder();

	return (
		<ResizablePanelGroup direction='horizontal'>
			<BuilderLayers
				activeLayer={activeLayer}
				setActiveLayer={setActiveLayer}
				layers={layers}
				setLayers={setLayers}
			/>
			<ResizableHandle withHandle />
			<BuilderModel
				setLayers={setLayers}
				layers={layers}
				activeLayer={activeLayer}
				setActiveLayer={setActiveLayer}
			/>
			<ResizableHandle withHandle />
			<BuilderCatalog
				activeLayer={activeLayer}
				setActiveLayer={setActiveLayer}
				setLayers={setLayers}
			/>
		</ResizablePanelGroup>
	);
};

export default OutfitBuilder;
