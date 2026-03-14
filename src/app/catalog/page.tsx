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
	Bundle,
	BundleParser,
} from '@/models/interfaces/dbInterfaces/bundle';
import {
	Item,
	ItemParser,
} from '@/models/interfaces/dbInterfaces/item';

const title = 'All Garments';

const Browse: React.FC = () => {
	const [types, setTypes] = useState<GarmentTypes[]>([]);
	const [styles, setStyles] = useState<GarmentStyles[]>([]);
	const [colors, setColors] = useState<BasicColors[]>([]);
	const [isModest, setIsModest] = useState<boolean>(false);

	const { data: filteredItemIds } = useGetData<Item>(
		TableNames.ITEMS,
		{
			where: {
				...(colors?.length && { [ItemParser.COLOR]: colors }),
				...(styles?.length && {
					[ItemParser.STYLE_TAGS]: styles,
				}),
			},
			returnFields: [ItemParser.ID],
		}
	);

	const mappedItemIds = filteredItemIds.map(
		(item) => item[ItemParser.ID]
	);

	const handleBundleCard = (bundle: Bundle): React.ReactElement => {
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
				fetchFromTable={TableNames.BUNDLES}
				whereClause={{
					[BundleParser.TAGS]: {
						[BundleParser.TYPE]: types,
						[BundleParser.IS_MODEST]: isModest,
					},
					[BundleParser.ITEM_IDS_PER_COLOR]: {
						$overlap: mappedItemIds,
					},
				}}
				renderCard={handleBundleCard}
			/>
			<PhoneFooter />
		</div>
	);
};

export default Browse;
