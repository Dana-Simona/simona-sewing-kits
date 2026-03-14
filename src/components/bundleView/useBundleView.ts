import { useParams } from 'next/navigation';
import { useState, useEffect } from 'react';

import { emitter } from '@/models/utils/eventEmitter/emitter';
import useBundleWithItems from '@/models/utils/db/useBundleWithItems';
import calculateItemPrice from '@/models/utils/commonFunctions/calculateItemPrice';
import {
	Item,
	ItemParser,
} from '@/models/interfaces/dbInterfaces/item';

import { AddToCartProps } from './pcBundleActions/pcBundleActions';

const useBundleView = () => {
	const bundleId = useParams()?.bundleId as string;
	const { data: bundlesAndItems, isLoading } = useBundleWithItems(bundleId);

	const [shownImageSrc, setShownImageSrc] = useState<string>('');
	const [selectedItems, setSelectedItems] = useState<Item>(
		bundlesAndItems?.items?.[0]
	);
	const [selectedSize, setSelectedSize] = useState<string>('m');

	const [addedToolPrice, setAddedToolPrice] = useState<number>(0);
	const [calcPrice, setCalcPrice] = useState<number>(0);

	useEffect(() => {
		setSelectedItems(bundlesAndItems?.items?.[0]);
	}, [bundlesAndItems?.bundle]);

	useEffect(() => {
		setShownImageSrc(
			bundlesAndItems?.items?.[0]?.[ItemParser.SRC] ?? ''
		);
	}, [bundlesAndItems?.items]);

	useEffect(() => {
		if (bundlesAndItems?.bundle) {
			const priceWithTools =
				calculateItemPrice(selectedSize, bundlesAndItems?.bundle) +
				addedToolPrice;

			setCalcPrice(priceWithTools);

			const dataForFooter: AddToCartProps = {
				calculatedPrice: priceWithTools,
				selectedItem: selectedItems,
				bundle: bundlesAndItems?.bundle,
				selectedSize,
			};
			emitter.emit('footerBundleData', dataForFooter);
		}
	}, [selectedSize, bundlesAndItems?.bundle, selectedItems]);

	return {
		bundle: bundlesAndItems?.bundle,
		items: bundlesAndItems?.items,
		shownImageSrc,
		selectedItems,
		selectedSize,
		calcPrice,
		isLoading,
		setShownImageSrc,
		setSelectedItems,
		setSelectedSize,
		setAddedToolPrice,
	};
};

export default useBundleView;
