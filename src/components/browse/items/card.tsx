import { SewingKitItem, SewingKitItemParser } from '@/models/interfaces/sewingKitItem';
import { ShopItemsBundle, ShopItemsBundleParser } from '@/models/interfaces/shopItemBundle';
import { TableNames } from '@/models/interfaces/tableNames';
import useGetData from '@/models/utils/db/getData';

interface Props {
	product: ShopItemsBundle;
}

const Card: React.FC<Props> = ({ product }) => {
	// const firstItem = product[ShopItemsBundleParser.ITEM_IDS_PER_COLOR];
	// const { getData } = useGetData(TableNames.SEWING_KIT_ITEMS);

	return (
		<div className='flex flex-col bg-gray-400 w-full justify-center items-center aspect-[3/4] rounded-2xl'>
			{/* <img src={product[ShopItemsBundleParser.SRC]} className='w-full h-full object-cover rounded-2xl' /> */}
		</div>
	);
};

export default Card;
