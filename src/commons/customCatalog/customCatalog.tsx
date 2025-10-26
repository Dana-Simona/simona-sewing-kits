import { CustomInfiniteScroll } from '@/commons/customInfiniteScroll';
import { TableNames } from '@/models/interfaces/dbInterfaces/tableNames';

import { useCustomCatalog } from './useCustomCatalog';

export interface BrowseItemsProps<T extends Record<string, string>> {
	fetchFromTable: TableNames;
	whereClause?: Record<T[keyof T], any>;
	renderCard: (item: any) => React.ReactElement;
}

const CustomCatalog = <T extends Record<string, string>>(
	props: BrowseItemsProps<T>
) => {
	const {
		isLoading,
		isError,
		error,
		allItems,
		totalProductsAmount,
		loadMoreData,
	} = useCustomCatalog(props);

	return (
		<div className='flex flex-col m-10 gap-5'>
			{isLoading && <span>Loading items...</span>}
			{isError && <span>Error loading items: {error?.message}</span>}

			{allItems.length === 0 && !isLoading && (
				<span>
					Couldn't find items matching your filters, remove some
					filters and try again
				</span>
			)}

			<CustomInfiniteScroll
				items={allItems}
				fetchData={loadMoreData}
				totalProductsAmount={totalProductsAmount}
				renderCard={props.renderCard}
			/>
		</div>
	);
};

export default CustomCatalog;
