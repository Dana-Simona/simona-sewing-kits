import { Bundle, BundleParser } from '@/models/interfaces/dbInterfaces/bundle';

const calculateItemPrice = (selectedSize: string, bundle: Bundle) => {
	// const fabricLengths = bundle[BundleParser.FABRIC_LENGTH];
	// const chosenSizeLength =
	// 	Object.entries(fabricLengths).find(
	// 		([size, _]) => size === selectedSize
	// 		// @ts-ignore
	// 	)?.[1] ?? fabricLengths[selectedSize];
	// const fabricType = bundle[BundleParser.FABRIC_TYPE];
	// const fabricPrice = fabricToPrice[fabricType] * chosenSizeLength;
	// const priceRounded = Math.round(fabricPrice * 100) / 100;

    return 1
};

export default calculateItemPrice;
