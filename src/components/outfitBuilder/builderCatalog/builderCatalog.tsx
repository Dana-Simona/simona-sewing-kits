'use client';
import { Dispatch, SetStateAction } from 'react';

import { Layer } from '@/models/interfaces/layer';
import useGetData from '@/models/utils/db/useGetData';
import { layerToGarmentTypeParser } from '@/models/enums/garmentTypes';
import { TableNames } from '@/models/interfaces/dbInterfaces/tableNames';
import {
	SewingKitItem,
	SewingKitItemParser,
} from '@/models/interfaces/dbInterfaces/sewingKitItem';
import {
	ShopItemsBundle,
	ShopItemsBundleParser,
} from '@/models/interfaces/dbInterfaces/shopItemBundle';

import CatalogItem from './catalogItem';
import { ResizablePanel } from '../../ui/resizable';

interface Props {
	activeLayer: Layer | undefined;
	setActiveLayer: Dispatch<SetStateAction<Layer | undefined>>;
	setLayers: Dispatch<SetStateAction<Layer[]>>;
}

const BuilderCatalog: React.FC<Props> = ({
	activeLayer,
	setActiveLayer,
	setLayers,
}) => {
	const bundleWhereClause = {
		[`${ShopItemsBundleParser.TAGS}->>'${ShopItemsBundleParser.TYPE}'`]:
			layerToGarmentTypeParser(activeLayer?.category),
	};

	const { data: bundles } = useGetData<ShopItemsBundle>(
		TableNames.SHOP_ITEM_BUNDLES,
		{ where: bundleWhereClause }
	);

	const bundleIds = bundles.map((bundle) => bundle[ShopItemsBundleParser.ID]);

	const { data: kits } = useGetData<SewingKitItem>(
		TableNames.SEWING_KIT_ITEMS,
		{
			where: { [SewingKitItemParser.BUNDLE_ID]: bundleIds },
		}
	);

	return (
		<ResizablePanel
			defaultSize={30}
			minSize={20}
		>
			<div className='grid grid-cols-3 gap-3 mx-5 overflow-auto h-full'>
				{kits.map((kit) => (
					<CatalogItem
						kit={kit}
						activeLayer={activeLayer}
						setActiveLayer={setActiveLayer}
						key={kit[SewingKitItemParser.ID]}
						setLayers={setLayers}
					/>
				))}
			</div>
		</ResizablePanel>
	);
};

export default BuilderCatalog;
