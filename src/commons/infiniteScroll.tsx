import { useState } from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';

import Card from '@/components/browse/items/card';
import LikableCard from '@/components/browse/items/likableCard';
import { ShopItemsBundle } from '@/models/interfaces/shopItemBundle';

interface Props {
	products: ShopItemsBundle[];
	fetchData: (page: number) => Promise<void>;
	totalProductsAmount: number;
	isLikable: boolean;
}

export const CustomInfiniteScroll = ({
	products,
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
			dataLength={products.length}
			next={handleLoadMoreData}
			hasMore={totalProductsAmount > products.length}
			loader={<p>Loading...</p>}
		>
			<div className="flex flex-col gap-5">
				{isLikable
					? products.map((item) => (
							<LikableCard
								product={item}
								key={item.id}
							/>
					  ))
					: products.map((item) => (
							<Card
								product={item}
								key={item.id}
							/>
					  ))}
			</div>
		</InfiniteScroll>
	);
};
