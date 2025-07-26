'use client';

import { ShopItemsBundle, ShopItemsBundleParser } from '@/models/interfaces/shopItemBundle';
import { TableNames } from '@/models/interfaces/tableNames';
import useGetData from '@/models/utils/db/getData';
import { usePathname } from 'next/navigation';

const ItemDetails: React.FC = () => {
	// const pathName = usePathname();
	// const urlComponents = pathName?.split('/');
	// const bundleId = urlComponents?.[urlComponents.length - 1];

	// const { data: bundle } = useGetData<ShopItemsBundle>(TableNames.SHOP_ITEM_BUNDLES, {
	// 	where: { [ShopItemsBundleParser.ID]: bundleId },
	// });

	// const chosenColor = '';
	// const chosenSize = '';
	// const chosenTools = '';
	// const allOutfitsWithThisBundle = '';

	return (
		<div> ItemDetails
				<div className='bg-pink-500'>title</div>
				<div className='bg-pink-600'>description</div>
				<div className='bg-pink-700'>size select</div>
				<div className='bg-pink-800'>Tools needed</div>
			</div>
	);
};

export default ItemDetails;
