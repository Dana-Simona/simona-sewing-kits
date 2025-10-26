'use client';
import { useState } from 'react';

import Banner from '@/components/browse/banner';
import TitleHighlight from '@/commons/title/title';
import { BasicColors } from '@/models/enums/colors';
import useGetData from '@/models/utils/db/useGetData';
import Filters from '@/components/browse/filters/filters';
import PcHeader from '@/commons/header/pcHeader/pcHeader';
import { GarmentTypes } from '@/models/enums/garmentTypes';
import PhoneFooter from '@/commons/phoneFooter/phoneFooter';
import { GarmentStyles } from '@/models/enums/garmentStyles';
import BundleCard from '@/components/browse/items/bundleCard';
import CustomCatalog from '@/commons/customCatalog/customCatalog';
import { TableNames } from '@/models/interfaces/dbInterfaces/tableNames';
import {
	ShopItemsBundle,
	ShopItemsBundleParser,
} from '@/models/interfaces/dbInterfaces/shopItemBundle';
import {
	SewingKitItem,
	SewingKitItemParser,
} from '@/models/interfaces/dbInterfaces/sewingKitItem';

const title = 'All sewing kits';

const Browse: React.FC = () => {
	const [types, setTypes] = useState<GarmentTypes[]>([]);
	const [styles, setStyles] = useState<GarmentStyles[]>([]);
	const [colors, setColors] = useState<BasicColors[]>([]);
	const [isModest, setIsModest] = useState<boolean>(false);

	const { data: filteredKitIds } = useGetData<SewingKitItem>(
		TableNames.SEWING_KIT_ITEMS,
		{
			where: {
				...(colors?.length && { [SewingKitItemParser.COLOR]: colors }),
				...(styles?.length && {
					[SewingKitItemParser.STYLE_TAGS]: styles,
				}),
			},
			returnFields: [SewingKitItemParser.ID],
		}
	);

	const mappedKitIds = filteredKitIds.map(
		(kit) => kit[SewingKitItemParser.ID]
	);

	const handleBundleCard = (bundle: ShopItemsBundle): React.ReactElement => {
		return (
			<BundleCard
				bundle={bundle}
				colors
				filterByColors={colors}
				filterByStyles={styles}
			/>
		);
	};

	return (
		<div className='flex flex-col'>
			<PcHeader />
			<Banner />
			<TitleHighlight className='-mt-20 mb-10 h-36'>
				{title}
			</TitleHighlight>
			<Filters
				isModest={isModest}
				setIsModest={setIsModest}
				types={types}
				setTypes={setTypes}
				styles={styles}
				setStyles={setStyles}
				colors={colors}
				setColors={setColors}
			/>
			<CustomCatalog
				fetchFromTable={TableNames.SHOP_ITEM_BUNDLES}
				whereClause={{
					[ShopItemsBundleParser.TAGS]: {
						[ShopItemsBundleParser.TYPE]: types,
						[ShopItemsBundleParser.IS_MODEST]: isModest,
					},
					[ShopItemsBundleParser.ITEM_IDS_PER_COLOR]: {
						$overlap: mappedKitIds,
					},
				}}
				renderCard={handleBundleCard}
			/>
			<PhoneFooter />
		</div>
	);
};

export default Browse;
