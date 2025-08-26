import { useState } from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';

import LikableCard from '@/components/browse/items/likableCard';
import { ShopItemsBundle } from '@/models/interfaces/shopItemBundle';

interface Props {
	bundles: ShopItemsBundle[];
	fetchData: (page: number) => Promise<void>;
	totalProductsAmount: number;
	isLikable?: boolean;
}

export const CustomInfiniteScroll = ({
	bundles,
	totalProductsAmount,
	fetchData,
	isLikable,
}: Props) => {
	const [page, setPage] = useState(1);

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
					? bundles.map((item) => (
							<LikableCard
								bundle={item}
								colors
								key={item.id}
							/>
					  ))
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
