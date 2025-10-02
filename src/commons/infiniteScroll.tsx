import { Dispatch, SetStateAction } from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';

import Card from '@/components/browse/items/card';
import { BasicColors } from '@/models/enums/colors';
import { GarmentStyles } from '@/models/enums/garmentStyles';
import LikableCard from '@/components/browse/items/likableCard';
import {
	SewingKitItem,
	SewingKitItemParser,
} from '@/models/interfaces/dbInterfaces/sewingKitItem';
import {
	ShopItemsBundle,
	ShopItemsBundleParser,
} from '@/models/interfaces/dbInterfaces/shopItemBundle';

import { useCustomInfiniteScroll } from './useInfiniteScroll';
import { cn } from '@/lib/utils';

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
	const { kitsByColor, filteredBundles, handleLoadMoreData, hasMore } =
		useCustomInfiniteScroll({
			bundles,
			totalProductsAmount,
			fetchData,
			filters,
		});

	return (
		<InfiniteScroll
			dataLength={bundles.length}
			next={handleLoadMoreData}
			hasMore={hasMore}
			loader={<p>Loading...</p>}
		>
			<div
				className='flex flex-col gap-12 mt-40
					tablet:grid tablet:grid-cols-2 tablet:mx-10
					laptop:gap-5 laptop:mx-24
					pc:mx-52'
			>
				<>
					{filteredBundles.map((bundle, index) => {
						const displayKitByFilter: SewingKitItem | undefined =
							kitsByColor.find(
								(kit) =>
									bundle[ShopItemsBundleParser.ID] ===
									kit[SewingKitItemParser.BUNDLE_ID]
							);
						return (
							<>
								{isLikable ? (
									<div
										className={cn(
											index % 2 == 0 && '-mt-40',
											'mx-5'
										)}
									>
										<LikableCard
											bundle={bundle}
											colors
											initialDisplayedKit={
												displayKitByFilter
											}
											key={bundle.id}
										/>
									</div>
								) : (
									<Card
										key={bundle[ShopItemsBundleParser.ID]}
										bundleId={
											bundle[ShopItemsBundleParser.ID]
										}
										displayedKit={
											displayKitByFilter || kitsByColor[0]
										}
									/>
								)}
							</>
						);
					})}
				</>
			</div>
		</InfiniteScroll>
	);
};
