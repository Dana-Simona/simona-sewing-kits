'use client';
import { Dispatch, SetStateAction } from 'react';

import useGetData from '@/models/utils/db/useGetData';
import { TableNames } from '@/models/interfaces/dbInterfaces/tableNames';
import {
	SewingKitItem,
	SewingKitItemParser,
} from '@/models/interfaces/dbInterfaces/sewingKitItem';
import { Layer } from '@/models/interfaces/layer';
import { layerToGarmentTypeParser } from '@/models/enums/garmentTypes';
import {
	ShopItemsBundle,
	ShopItemsBundleParser,
} from '@/models/interfaces/dbInterfaces/shopItemBundle';

import { ResizablePanel } from '../../ui/resizable';
import CatalogItem from './catalogItem';

interface Props {
	activeLayer: Layer | undefined;
	setActiveLayer: Dispatch<SetStateAction<Layer | undefined>>;
}

const BuilderCatalog: React.FC<Props> = ({ activeLayer, setActiveLayer }) => {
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

	console.log(activeLayer);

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
					/>
				))}
			</div>
		</ResizablePanel>
	);
};

export default BuilderCatalog;
