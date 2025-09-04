'use client';
import { Dispatch, SetStateAction, useEffect, useMemo, useState } from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';

import { BasicColors } from '@/models/enums/colors';
import { GarmentStyles } from '@/models/enums/garmentStyles';
import LikableCard from '@/components/browse/items/likableCard';
import {
	ShopItemsBundle,
	ShopItemsBundleParser,
} from '@/models/interfaces/dbInterfaces/shopItemBundle';
import useGetData from '@/models/utils/db/useGetData';
import {
	SewingKitItem,
	SewingKitItemParser,
} from '@/models/interfaces/dbInterfaces/sewingKitItem';
import { TableNames } from '@/models/interfaces/dbInterfaces/tableNames';
import { intersectionBy } from 'lodash';

interface Props {
	bundles: ShopItemsBundle[];
	fetchData: (page: number) => Promise<void>;
	totalProductsAmount: number;
	isLikable?: boolean;
	filters?: {
		styles: GarmentStyles[];
		colors: BasicColors[];
		setTotalProductsAmount: Dispatch<SetStateAction<number>>;
	};
}

export const CustomInfiniteScroll = ({
	bundles,
	totalProductsAmount,
	fetchData,
	isLikable,
	filters,
}: Props) => {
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
	return (
		<InfiniteScroll
			dataLength={bundles.length}
			next={handleLoadMoreData}
			hasMore={totalProductsAmount > bundles.length}
			loader={<p>Loading...</p>}
		>
			<div
				className='flex flex-col gap-5 
			tablet:grid tablet:grid-cols-2 tablet:gap-12 tablet:mx-10
			laptop:grid laptop:grid-cols-3 laptop:gap-5 laptop:mx-24
			pc:grid pc:grid-cols-3 pc:mx-52 pc:gap-10
			'
			>
				{isLikable
					? filteredBundles.map((item) => {
							const displayKitByFilter:
								| SewingKitItem
								| undefined = kitsByColor.find(
								(kit) =>
									item[ShopItemsBundleParser.ID] ===
									kit[SewingKitItemParser.BUNDLE_ID]
							);
							return (
								<LikableCard
									bundle={item}
									colors
									initialDisplayedKit={displayKitByFilter}
									key={item.id}
								/>
							);
					  })
					: bundles.map((item) => (
							<></>
							// <Card
							// 	product={item}
							// 	displayedKit={}
							// 	key={item.id}
							// />
					  ))}
			</div>
		</InfiniteScroll>
	);
};
