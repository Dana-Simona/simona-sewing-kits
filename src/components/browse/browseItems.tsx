'use client';
import { useEffect, useState } from 'react';

import useGetData from '@/models/utils/db/getData';
import useCountRows from '@/models/utils/db/countRows';
import { TableNames } from '@/models/interfaces/tableNames';
import { CustomInfiniteScroll } from '@/commons/infiniteScroll';
import { SewingKitItem } from '@/models/interfaces/sewingKitItem';
import { ShopItemsBundle } from '@/models/interfaces/shopItemBundle';

const BrowseItems: React.FC = () => {
	const itemsPerPage = 20;

	const { getCount } = useCountRows();
	const { getData, isLoading } = useGetData<ShopItemsBundle>(TableNames.SHOP_ITEM_BUNDLES);

	const [visibleItems, setVisibleItems] = useState<ShopItemsBundle[]>([]);
	const [totalProductsAmount, setTotalProductsAmount] = useState<number>(0);

	useEffect(() => {
		const fetchInitialData = async () => {
			try {
				const countProductRows = await getCount(TableNames.SEWING_KIT_ITEMS);
				setTotalProductsAmount(countProductRows);
				const fetchItemBatch = await getData({ range: `0-${itemsPerPage - 1}` });
				if (fetchItemBatch) {
					setVisibleItems(fetchItemBatch);
				}
			} catch (error) {
				console.error('Failed to fetch initial data:', error);
			}
		};

		if (!isLoading) {
			fetchInitialData();
		}
	}, []);

	const fetchData = async (page: number) => {
		const minRange = (page - 1) * itemsPerPage;
		const maxRange = minRange + itemsPerPage - 1;
		const fetchItemBatch = await getData({ range: `${minRange}-${maxRange}` });

		setVisibleItems((prevItems) => [...prevItems, ...fetchItemBatch]);
	};

	return (
		<div className='flex flex-col m-10 gap-5'>
			<CustomInfiniteScroll
				products={visibleItems}
				fetchData={fetchData}
				totalProductsAmount={totalProductsAmount}
				isLikable
			/>
		</div>
	);
};

export default BrowseItems;
