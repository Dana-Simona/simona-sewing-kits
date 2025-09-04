import {
	ShopItemsBundle,
	ShopItemsBundleParser,
} from '@/models/interfaces/dbInterfaces/shopItemBundle';
import { fabricToPrice } from '@/models/enums/fabricTypes';

interface Props {
	product: ShopItemsBundle;
}

const CardPrice: React.FC<Props> = ({ product }) => {
	const fabricType = product[ShopItemsBundleParser.FABRIC_TYPE];
	const pricePerMeter = fabricToPrice[fabricType];
	const avgLength = product[ShopItemsBundleParser.FABRIC_LENGTH].l;
	const avgPrice = avgLength * pricePerMeter;
	const avgPriceWithTwoDecimals = Math.round(avgPrice * 100) / 100;

	return <div className='text-lg pc:text-4xl'>{avgPriceWithTwoDecimals}$</div>;
};

export default CardPrice;
