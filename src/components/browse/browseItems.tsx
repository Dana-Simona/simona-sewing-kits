'use client';
import { useEffect, useMemo, useState } from 'react';

import useGetData from '@/models/utils/db/getData';
import { BasicColors } from '@/models/enums/colors';
import { GarmentTypes } from '@/models/enums/garmentTypes';
import { TableNames } from '@/models/interfaces/tableNames';
import { GarmentStyles } from '@/models/enums/garmentStyles';
import { CustomInfiniteScroll } from '@/commons/infiniteScroll';
import {
	ShopItemsBundle,
	ShopItemsBundleParser,
} from '@/models/interfaces/shopItemBundle';

interface Props {
	isModest: boolean;
	types: GarmentTypes[];
	styles: GarmentStyles[];
	colors: BasicColors[];
}

const BrowseItems: React.FC<Props> = ({ isModest, types, styles, colors }) => {
	const itemsPerPage = 20;

	const { getData, isLoading } = useGetData<ShopItemsBundle>(
		TableNames.SHOP_ITEM_BUNDLES
	);

	const [visibleItems, setVisibleItems] = useState<ShopItemsBundle[]>([]);
	const [filteredItems, setFilteredItems] = useState<ShopItemsBundle[]>([]);

	useEffect(() => {
		const fetchInitialData = async () => {
			try {
				const fetchItemBatch = await getData({
					range: `0-${itemsPerPage - 1}`,
				});
				if (fetchItemBatch) {
					setVisibleItems(fetchItemBatch);
				}
			} catch (error) {
				console.error('Failed to fetch initial data:', error);
			}
		};

		if (!isLoading) {
			fetchInitialData();
		}
	}, []);

	const fetchData = async (page: number) => {
		const minRange = (page - 1) * itemsPerPage;
		const maxRange = minRange + itemsPerPage - 1;
		const fetchItemBatch = await getData({
			range: `${minRange}-${maxRange}`,
		});

		setVisibleItems((prevItems) => [...prevItems, ...fetchItemBatch]);
	};

	useMemo(() => {
		const filtered = visibleItems.filter((item) => {
			const itemModesty =
				item[ShopItemsBundleParser.TAGS][
					ShopItemsBundleParser.IS_MODEST
				];
			const itemType =
				item[ShopItemsBundleParser.TAGS][ShopItemsBundleParser.TYPE];
			return (
				(isModest ? itemModesty : true) &&
				(types.length > 0
					? types.find((type) => type === itemType)
					: true)
			);
		});
		setFilteredItems(filtered);
	}, [isModest, types, visibleItems]);

	return (
		<div className='flex flex-col m-10 gap-5'>
			{filteredItems.length === 0 && (
				<span>
					Couldn't find items matching your filters, remove some
					filters and try again
				</span>
			)}
			<CustomInfiniteScroll
				bundles={filteredItems}
				fetchData={fetchData}
				totalProductsAmount={filteredItems.length}
				isLikable
			/>
		</div>
	);
};

export default BrowseItems;
