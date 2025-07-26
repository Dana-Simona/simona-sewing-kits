'use client';

import LikableItem from '@/commons/Items/likableItem/likableItem';
import { ShopItemsBundle, ShopItemsBundleParser } from '@/models/interfaces/shopItemBundle';
import { TableNames } from '@/models/interfaces/tableNames';
import useGetData from '@/models/utils/db/getData';
import { usePathname } from 'next/navigation';

const BrowseItem: React.FC = () => {
	const pathName = usePathname();
	const urlComponents = pathName?.split('/');
	const bundleId = urlComponents?.[urlComponents.length - 1];

	const { data: bundle } = useGetData<ShopItemsBundle>(TableNames.SHOP_ITEM_BUNDLES, {
		where: { [ShopItemsBundleParser.ID]: bundleId },
	});

	// const chosenColor = '';
	// const chosenSize = '';
	// const chosenTools = '';
	// const allOutfitsWithThisBundle = '';

	return (
		<div>
			<div className='bg-pink-300 w-full h-full flex justify-around'>
				{bundle?.[0] && <LikableItem bundle={bundle?.[0]}/>}
				<div className='bg-pink-600'>all pics</div>
			</div>
			<div className='bg-pink-400'>colors</div>
		</div>
	);
};

export default BrowseItem;
