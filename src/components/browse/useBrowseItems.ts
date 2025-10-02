'use client';
import { useEffect, useMemo, useState } from 'react';

import { BasicColors } from '@/models/enums/colors';
import { GarmentTypes } from '@/models/enums/garmentTypes';
import { GarmentStyles } from '@/models/enums/garmentStyles';
import useInfiniteData from '@/models/utils/db/useInfiniteData';
import { TableNames } from '@/models/interfaces/dbInterfaces/tableNames';
import {
	ShopItemsBundle,
	ShopItemsBundleParser,
} from '@/models/interfaces/dbInterfaces/shopItemBundle';

interface UseBrowseItemsProps {
	isModest: boolean;
	types: GarmentTypes[];
	styles: GarmentStyles[];
	colors: BasicColors[];
	isLikable?: boolean;
}

export const useBrowseItems = ({
	isModest,
	types,
	styles,
	colors,
	isLikable,
}: UseBrowseItemsProps) => {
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

	return {
		isLoading,
		isError,
		error,
		allBundles,
		totalProductsAmount,
		loadMoreData,
		hasNextPage,
		isFetchingNextPage,
		colors,
		styles,
		isLikable,
		setTotalProductsAmount,
	};
};
