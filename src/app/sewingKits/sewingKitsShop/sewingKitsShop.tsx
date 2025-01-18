'use client';
import LikableItem from '@/commons/Items/likableItem/likableItem';
import { ShopItemsBundle, ShopItemsBundleParser } from '@/models/interfaces/shopItemBundle';
import { TableNames } from '@/models/interfaces/tableNames';
import useGetData from '@/models/utils/getData';

const SewingKitsShop: React.FC = () => {
	const { data: bundles } = useGetData<ShopItemsBundle>(TableNames.SHOP_ITEM_BUNDLES);

	return (
		<div className='mb-64 grid gap-5 grid-cols-3'>
			{bundles?.map((bundle) => (
				<LikableItem bundle={bundle} key={bundle[ShopItemsBundleParser.ID]} />
			))}
		</div>
	);
};

export default SewingKitsShop;
