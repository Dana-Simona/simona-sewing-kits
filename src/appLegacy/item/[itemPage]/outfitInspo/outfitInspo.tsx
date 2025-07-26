'use client';

import { ShopItemsBundle, ShopItemsBundleParser } from '@/models/interfaces/shopItemBundle';
import { TableNames } from '@/models/interfaces/tableNames';
import useGetData from '@/models/utils/db/getData';
import { usePathname } from 'next/navigation';

const OutfitInspo: React.FC = () => {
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
		<div> OutfitInspo
				<div>outfit inspo title</div>
				<div>create your own outfit</div>
				<div>
					<div>outfit cards</div>
				</div>
			</div>
	);
};

export default OutfitInspo;
