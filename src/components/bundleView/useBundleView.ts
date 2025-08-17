import { useParams } from 'next/navigation';
import { useState, useEffect } from 'react';

import useGetData from '@/models/utils/db/getData';
import { fabricToPrice } from '@/models/enums/fabricTypes';
import { TableNames } from '@/models/interfaces/tableNames';
import { emitter } from '@/models/utils/eventEmitter/emitter';
import {
	SewingKitItem,
	SewingKitItemParser,
} from '@/models/interfaces/sewingKitItem';
import {
	ShopItemsBundle,
	ShopItemsBundleParser,
} from '@/models/interfaces/shopItemBundle';
import { AddToCartProps } from './pcBundleActions/pcBundleActions';

const useBundleView = () => {
	const bundleId = useParams()?.bundleId;
	const { getData: getBundle, isLoading: isBundleLoading } =
		useGetData<ShopItemsBundle>(TableNames.SHOP_ITEM_BUNDLES);
	const { getData: getKits, isLoading: isKitsLoading } =
		useGetData<SewingKitItem>(TableNames.SEWING_KIT_ITEMS);

	const [bundle, setBundle] = useState<ShopItemsBundle>();
	const [kits, setKits] = useState<SewingKitItem[]>([]);
	const [shownImageSrc, setShownImageSrc] = useState<string>('');

	const [selectedKit, setSelectedKit] = useState<SewingKitItem>(kits[0]);
	const [selectedSize, setSelectedSize] = useState<string>('m');
	const [selectedToolsIds, setSelectedToolsIds] = useState<string[]>([]);

	const [addedToolPrice, setAddedToolPrice] = useState<number>(0);
	const [calcPrice, setCalcPrice] = useState<number>(0);

	useEffect(() => {
		const getBundleFromURL = async () => {
			const dbBundle = await getBundle({ where: { id: bundleId } });
			setBundle(dbBundle[0]);
		};

		const getAllKitsInBundle = async () => {
			const allKitsInBundle = await getKits({
				where: { [SewingKitItemParser.BUNDLE_ID]: bundleId },
			});
			setKits(allKitsInBundle);
			setSelectedKit(allKitsInBundle[0]);
		};

		getBundleFromURL();
		getAllKitsInBundle();
	}, []);

	useEffect(() => {
		if (bundle) {
			const fabricLengths = bundle[ShopItemsBundleParser.FABRIC_LENGTH];
			const chosenSizeLength =
				Object.entries(fabricLengths).find(
					([size, _]) => size === selectedSize
					// @ts-ignore
				)?.[1] ?? fabricLengths[selectedSize];
			const fabricType = bundle[ShopItemsBundleParser.FABRIC_TYPE];
			const fabricPrice = fabricToPrice[fabricType] * chosenSizeLength;

			const priceWithTools = fabricPrice + addedToolPrice;

			setCalcPrice(priceWithTools);

			const dataForFooter: AddToCartProps = {
				calculatedPrice: priceWithTools,
				selectedKit: selectedKit,
				bundle: bundle,
				selectedSize: selectedSize,
				selectedToolsIds: selectedToolsIds,
			};
			emitter.emit('footerBundleData', dataForFooter);
		}
	}, [selectedSize, bundle, selectedToolsIds, selectedKit]);

	return {
		bundle,
		kits,
		shownImageSrc,
		selectedKit,
		selectedSize,
		selectedToolsIds,
		calcPrice,
		isKitsLoading,
		isBundleLoading,
		setShownImageSrc,
		setSelectedKit,
		setSelectedSize,
		setSelectedToolsIds,
		setAddedToolPrice,
	};
};

export default useBundleView;
