'use client';
import { useEffect, useMemo, useState } from 'react';

import { BasicColors } from '@/models/enums/colors';
import { GarmentTypes } from '@/models/enums/garmentTypes';
import { TableNames } from '@/models/interfaces/dbInterfaces/tableNames';
import { GarmentStyles } from '@/models/enums/garmentStyles';
import { CustomInfiniteScroll } from '@/commons/infiniteScroll';
import {
	ShopItemsBundle,
	ShopItemsBundleParser,
} from '@/models/interfaces/dbInterfaces/shopItemBundle';
import useInfiniteData from '@/models/utils/db/useInfiniteData';

interface Props {
	isModest: boolean;
	types: GarmentTypes[];
	styles: GarmentStyles[];
	colors: BasicColors[];
}

const BrowseItems: React.FC<Props> = ({ isModest, types, styles, colors }) => {
	const itemsPerPage = 5;

	const [totalProductsAmount, setTotalProductsAmount] = useState<number>(0);

	const whereClause = useMemo(() => {
		const where: Record<string, any> = {};

		if (isModest) {
			where[
				`${ShopItemsBundleParser.TAGS}->>'${ShopItemsBundleParser.IS_MODEST}'`
			] = 'true';
		}

		if (types.length > 0) {
			where[
				`${ShopItemsBundleParser.TAGS}->>'${ShopItemsBundleParser.TYPE}'`
			] = types;
		}

		return where;
	}, [isModest, types]);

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
		where: whereClause,
	});

	const allBundles = useMemo(() => {
		return data?.pages.flatMap((page) => page.data) || [];
	}, [data]);

	useEffect(() => {
		const countProducts = data?.pages[0]?.pagination.totalCount || 0;
		setTotalProductsAmount(countProducts);
	}, [data?.pages]);

	const loadMoreData = async () => {
		if (hasNextPage && !isFetchingNextPage) {
			await fetchNextPage();
		}
	};

	return (
		<div className='flex flex-col m-10 gap-5'>
			{isLoading && <span>Loading items...</span>}
			{isError && <span>Error loading items: {error?.message}</span>}

			{allBundles.length === 0 && !isLoading && (
				<span>
					Couldn't find items matching your filters, remove some
					filters and try again
				</span>
			)}

			<CustomInfiniteScroll
				bundles={allBundles}
				fetchData={loadMoreData}
				totalProductsAmount={totalProductsAmount}
				isLikable
				filters={{ colors, styles, setTotalProductsAmount }}
			/>
		</div>
	);
};

export default BrowseItems;
