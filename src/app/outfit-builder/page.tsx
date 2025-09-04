'use client';
import { useState } from 'react';

import { Layer } from '@/models/interfaces/layer';
import PcHeader from '@/commons/header/pcHeader/pcHeader';
import PhoneFooter from '@/commons/phoneFooter/phoneFooter';
import BuilderModel from '@/components/outfitBuilder/builderModel';
import BuilderLayers from '@/components/outfitBuilder/builderLayers/builderLayers';
import BuilderCatalog from '@/components/outfitBuilder/builderCatalog/builderCatalog';
import {
	ResizableHandle,
	ResizablePanelGroup,
} from '@/components/ui/resizable';

const OutfitBuilder: React.FC = () => {
	const [activeLayer, setActiveLayer] = useState<Layer | undefined>();
	const [layers, setLayers] = useState<Layer[]>([]);

	return (
		<div className='flex flex-col h-[90vh]'>
			<PcHeader />
			<ResizablePanelGroup direction='horizontal'>
				<BuilderLayers
					activeLayer={activeLayer}
					setActiveLayer={setActiveLayer}
					layers={layers}
					setLayers={setLayers}
				/>
				<ResizableHandle withHandle />
				<BuilderModel />
				<ResizableHandle withHandle />
				<BuilderCatalog
					activeLayer={activeLayer}
					setActiveLayer={setActiveLayer}
				/>
			</ResizablePanelGroup>
			<PhoneFooter />
		</div>
	);
};

export default OutfitBuilder;
