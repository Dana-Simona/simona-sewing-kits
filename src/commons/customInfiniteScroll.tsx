import InfiniteScroll from 'react-infinite-scroll-component';

import { cn } from '@/lib/utils';

import { useCustomInfiniteScroll } from './useCustomInfiniteScroll';

interface Props<T extends Record<string, unknown>> {
	items: Partial<T>[];
	fetchData: (page: number) => Promise<void>;
	totalProductsAmount: number;
	renderCard: (item: any) => React.ReactElement;
}

export const CustomInfiniteScroll = <T extends Record<string, unknown>>({
	items,
	totalProductsAmount,
	fetchData,
	renderCard,
}: Props<T>) => {
	const { handleLoadMoreData, hasMore } = useCustomInfiniteScroll({
		items,
		totalProductsAmount,
		fetchData,
	});

	return (
		<InfiniteScroll
			dataLength={items.length}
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
				{items.map((item, index) => {
					const itemId =
						Object.values(item).find((value) => value === 'id') ??
						index;

					return (
						<div
							className={cn(
								index % 2 == 0 && '-mt-40',
								'mx-5',
								'text-white'
							)}
							key={itemId}
						>
							{renderCard(item)}
						</div>
					);
				})}
			</div>
		</InfiniteScroll>
	);
};
