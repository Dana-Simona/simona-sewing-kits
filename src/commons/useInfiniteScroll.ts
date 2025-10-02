'use client';
import { intersectionBy } from 'lodash';
import InfiniteScroll from 'react-infinite-scroll-component';
import { Dispatch, SetStateAction, useEffect, useMemo, useState } from 'react';

import Card from '@/components/browse/items/card';
import { BasicColors } from '@/models/enums/colors';
import useGetData from '@/models/utils/db/useGetData';
import { GarmentStyles } from '@/models/enums/garmentStyles';
import LikableCard from '@/components/browse/items/likableCard';
import { TableNames } from '@/models/interfaces/dbInterfaces/tableNames';
import {
	SewingKitItem,
	SewingKitItemParser,
} from '@/models/interfaces/dbInterfaces/sewingKitItem';
import {
	ShopItemsBundle,
	ShopItemsBundleParser,
} from '@/models/interfaces/dbInterfaces/shopItemBundle';

interface UseCustomInfiniteScrollProps {
	bundles: ShopItemsBundle[];
	fetchData: (page: number) => Promise<void>;
	totalProductsAmount: number;
	filters?: {
		styles: GarmentStyles[];
		colors: BasicColors[];
		setTotalProductsAmount: Dispatch<SetStateAction<number>>;
	};
}

export const useCustomInfiniteScroll = ({
	bundles,
	totalProductsAmount,
	fetchData,
	filters,
}: UseCustomInfiniteScrollProps) => {
	const [page, setPage] = useState(1);

	const { data: kitsByStyle } = useGetData<SewingKitItem>(
		TableNames.SEWING_KIT_ITEMS,
		{
			where: {
				[SewingKitItemParser.STYLE_TAGS]: filters?.styles,
			},
			enabled: !!filters?.styles?.length,
		}
	);

	const { data: kitsByColor } = useGetData<SewingKitItem>(
		TableNames.SEWING_KIT_ITEMS,
		{
			where: {
				[SewingKitItemParser.COLOR]: filters?.colors,
			},
			enabled: !!filters?.colors?.length,
		}
	);

	const kitsByFilters = useMemo(() => {
		if (!!filters?.colors?.length && !!filters?.styles?.length) {
			return intersectionBy(kitsByColor, kitsByStyle, 'id');
		}
		if (!!filters?.colors?.length) {
			return kitsByColor;
		}
		if (!!filters?.styles?.length) {
			return kitsByStyle;
		}
		return null;
	}, [kitsByColor, kitsByStyle]);

	useEffect(() => {
		if (kitsByFilters) {
			filters?.setTotalProductsAmount(kitsByFilters.length);
		}
	}, [kitsByFilters]);

	const filteredBundles = useMemo(() => {
		if (!kitsByFilters) {
			return bundles;
		} else {
			return bundles.filter((bundle) =>
				kitsByFilters?.find(
					(kit) =>
						bundle[ShopItemsBundleParser.ID] ===
						kit[SewingKitItemParser.BUNDLE_ID]
				)
			);
		}
	}, [kitsByColor]);

	const handleLoadMoreData = async () => {
		try {
			const nextPage = page + 1;
			await fetchData(nextPage);
			setPage(nextPage);
		} catch (error) {
			console.error('Failed to load more data:', error);
		}
	};

	return {
		page,
		kitsByStyle,
		kitsByColor,
		kitsByFilters,
		filteredBundles,
		handleLoadMoreData,
		hasMore: totalProductsAmount > bundles.length,
	};
};
