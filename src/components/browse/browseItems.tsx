import { BasicColors } from '@/models/enums/colors';
import { GarmentTypes } from '@/models/enums/garmentTypes';
import { GarmentStyles } from '@/models/enums/garmentStyles';
import { CustomInfiniteScroll } from '@/commons/infiniteScroll';

import { useBrowseItems } from './useBrowseItems';

interface Props {
	isModest: boolean;
	types: GarmentTypes[];
	styles: GarmentStyles[];
	colors: BasicColors[];
	isLikable?: boolean;
}

const BrowseItems: React.FC<Props> = (props) => {
	const {
		isLoading,
		isError,
		error,
		allBundles,
		totalProductsAmount,
		loadMoreData,
		colors,
		styles,
		isLikable,
		setTotalProductsAmount,
	} = useBrowseItems(props);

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
				isLikable={isLikable}
				filters={{ colors, styles, setTotalProductsAmount }}
			/>
		</div>
	);
};

export default BrowseItems;
