'use client';
import { User } from 'next-auth';
import { Dispatch, SetStateAction, useState } from 'react';

import { Layer } from '@/models/interfaces/layer';
import useGetData from '@/models/utils/db/useGetData';
import { UsersParser } from '@/models/interfaces/dbInterfaces/user';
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
import OutfitBuilderAdmin from '../outfitBuilderAdmin/outfitBuilderAdmin';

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
	const localUser = localStorage.getItem('User');
	const parsedUser: User = localUser && JSON.parse(localUser);
	const isAdmin = parsedUser?.[UsersParser.ID] === 'Admin';
	const [isAdminMode, setIsAdminMode] = useState<boolean>(false);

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
			{isAdmin && isAdminMode ? (
				<OutfitBuilderAdmin
					setIsAdminMode={setIsAdminMode}
					activeLayer={activeLayer}
					setActiveLayer={setActiveLayer}
					setLayers={setLayers}
				/>
			) : (
				<div className='grid grid-cols-3 gap-3 mx-5 overflow-auto h-full'>
					{kits.map((kit) => (
						<CatalogItem
							kit={kit}
							activeLayer={activeLayer}
							setActiveLayer={setActiveLayer}
							key={kit[SewingKitItemParser.ID]}
							setLayers={setLayers}
							onClick={() => setIsAdminMode(true)}
						/>
					))}
				</div>
			)}
		</ResizablePanel>
	);
};

export default BuilderCatalog;
