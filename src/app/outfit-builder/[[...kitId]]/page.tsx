'use client';
import { useState } from 'react';
import { uniqueId } from 'lodash';

import { Layer } from '@/models/interfaces/layer';
import PcHeader from '@/commons/header/pcHeader/pcHeader';
import PhoneFooter from '@/commons/phoneFooter/phoneFooter';
import BuilderModel from '@/components/outfitBuilder/builderModel/builderModel';
import BuilderLayers from '@/components/outfitBuilder/builderLayers/builderLayers';
import BuilderCatalog from '@/components/outfitBuilder/builderCatalog/builderCatalog';
import {
	ResizableHandle,
	ResizablePanelGroup,
} from '@/components/ui/resizable';
import { useParams } from 'next/navigation';
import { garmentTypeToLayerTypeParser } from '@/models/enums/garmentTypes';
import useKit from '@/models/utils/db/useKit';
import { SewingKitItemParser } from '@/models/interfaces/dbInterfaces/sewingKitItem';
import useGetData from '@/models/utils/db/useGetData';
import { TableNames } from '@/models/interfaces/dbInterfaces/tableNames';
import {
	ShopItemsBundle,
	ShopItemsBundleParser,
} from '@/models/interfaces/dbInterfaces/shopItemBundle';

const OutfitBuilder: React.FC = () => {
	const kitId = useParams()?.kitId?.[0] as string | undefined;
	const { data: kitFromUrl } = useKit(kitId);
	const { data: bundleFromKit } = useGetData<ShopItemsBundle>(
		TableNames.SHOP_ITEM_BUNDLES,
		{
			where: {
				[ShopItemsBundleParser.ID]:
					kitFromUrl?.[SewingKitItemParser.BUNDLE_ID],
			},
			returnFields: [ShopItemsBundleParser.TAGS],
			enabled: !!kitFromUrl,
		}
	);

	const kitType =
	bundleFromKit[0]?.[ShopItemsBundleParser.TAGS]?.[
		ShopItemsBundleParser.TYPE
	];
	const kitFirstVariation =
	kitFromUrl?.[SewingKitItemParser.OUTFIT_VARIATIONS_IDS]?.[0];
	
	const defaultLayer: Layer | undefined =
	!!kitId && !!kitFirstVariation
	? {
		category: garmentTypeToLayerTypeParser(kitType),
		itemId: kitId,
		layerId: uniqueId(),
		variationId: kitFirstVariation,
		zIndex: 1,
	}
	: undefined;
	
	const [activeLayer, setActiveLayer] = useState<Layer | undefined>(
		defaultLayer
	);
	const [layers, setLayers] = useState<Layer[]>(
		defaultLayer ? [defaultLayer] : []
	);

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
			<PhoneFooter />
		</div>
	);
};

export default OutfitBuilder;
