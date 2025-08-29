'use client';
import { useMemo } from 'react';

import { BasicColors } from '@/models/enums/colors';
import { GarmentTypes } from '@/models/enums/garmentTypes';
import { TableNames } from '@/models/interfaces/tableNames';
import { GarmentStyles } from '@/models/enums/garmentStyles';
import { CustomInfiniteScroll } from '@/commons/infiniteScroll';
import useInfiniteData from '@/models/utils/hooks/useInfiniteData';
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

	const {
		data,
		fetchNextPage,
		hasNextPage,
		isFetchingNextPage,
		isLoading,
		isError,
		error,
	} = useInfiniteData<ShopItemsBundle>(TableNames.SHOP_ITEM_BUNDLES, {
		pageSize: itemsPerPage,
	});

	const allBundles = useMemo(() => {
		return data?.pages.flat() || [];
	}, [data]);

	const filteredItems = useMemo(() => {
		return allBundles.filter((item) => {
			const itemModesty =
				item[ShopItemsBundleParser.TAGS]?.[
					ShopItemsBundleParser.IS_MODEST
				];
			const itemType =
				item[ShopItemsBundleParser.TAGS]?.[ShopItemsBundleParser.TYPE];

			return (
				(isModest ? itemModesty : true) &&
				(types.length > 0 ? types.includes(itemType) : true)
			);
		});
	}, [allBundles, isModest, types]);

	const loadMoreData = async (page: number) => {
		if (hasNextPage && !isFetchingNextPage) {
			await fetchNextPage();
		}
	};

	return (
		<div className='flex flex-col m-10 gap-5'>
			{isLoading && <span>Loading items...</span>}
			{isError && <span>Error loading items: {error?.message}</span>}
			{filteredItems.length === 0 && !isLoading && (
				<span>
					Couldn't find items matching your filters, remove some
					filters and try again
				</span>
			)}

			<CustomInfiniteScroll
				bundles={filteredItems}
				fetchData={loadMoreData}
				totalProductsAmount={filteredItems.length}
				isLikable
			/>
		</div>
	);
};

export default BrowseItems;
