import { fabricToPrice } from '@/models/enums/fabricTypes';
import { ShopItemsBundle, ShopItemsBundleParser } from '@/models/interfaces/dbInterfaces/shopItemBundle';

const calculateKitPrice = (selectedSize: string, bundle: ShopItemsBundle) => {
	const fabricLengths = bundle[ShopItemsBundleParser.FABRIC_LENGTH];
	const chosenSizeLength =
		Object.entries(fabricLengths).find(
			([size, _]) => size === selectedSize
			// @ts-ignore
		)?.[1] ?? fabricLengths[selectedSize];
	const fabricType = bundle[ShopItemsBundleParser.FABRIC_TYPE];
	const fabricPrice = fabricToPrice[fabricType] * chosenSizeLength;
	const priceRounded = Math.round(fabricPrice * 100) / 100;

    return priceRounded
};

export default calculateKitPrice;
