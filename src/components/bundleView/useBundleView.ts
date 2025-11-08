import { useParams } from 'next/navigation';
import { useState, useEffect } from 'react';

import useGetData from '@/models/utils/db/useGetData';
import { emitter } from '@/models/utils/eventEmitter/emitter';
import useBundleWithKits from '@/models/utils/db/useBundleWithKits';
import { TableNames } from '@/models/interfaces/dbInterfaces/tableNames';
import { Tools, ToolsParser } from '@/models/interfaces/dbInterfaces/tools';
import calculateKitPrice from '@/models/utils/commonFunctions/calculateKitPrice';
import { ShopItemsBundleParser } from '@/models/interfaces/dbInterfaces/shopItemBundle';
import {
	SewingKitItem,
	SewingKitItemParser,
} from '@/models/interfaces/dbInterfaces/sewingKitItem';

import { AddToCartProps } from './pcBundleActions/pcBundleActions';

const useBundleView = () => {
	const bundleId = useParams()?.bundleId as string;
	const { data: bundlesAndKits, isLoading } = useBundleWithKits(bundleId);
	const { data: tools } = useGetData<Tools>(TableNames.TOOLS, {
		where: {
			[ToolsParser.ID]:
				bundlesAndKits?.bundle?.[ShopItemsBundleParser.TOOLS_ID_NEEDED],
			[ToolsParser.IS_NEGOTIABLE]: true,
		},
		returnFields: [
			ToolsParser.ID,
			ToolsParser.IN_STOCK,
			ToolsParser.MARKUP_PRICE,
			ToolsParser.SRC,
			ToolsParser.TITLE,
		],
	});

	const [shownImageSrc, setShownImageSrc] = useState<string>('');
	const [selectedKit, setSelectedKit] = useState<SewingKitItem>(
		bundlesAndKits?.kits?.[0]
	);
	const [selectedSize, setSelectedSize] = useState<string>('m');
	const [selectedTools, setSelectedTools] = useState<Tools[]>([]);

	const [addedToolPrice, setAddedToolPrice] = useState<number>(0);
	const [calcPrice, setCalcPrice] = useState<number>(0);

	useEffect(() => {
		setSelectedKit(bundlesAndKits?.kits?.[0]);
	}, [bundlesAndKits?.bundle]);

	useEffect(() => {
		setShownImageSrc(
			bundlesAndKits?.kits?.[0]?.[SewingKitItemParser.SRC] ?? ''
		);
	}, [bundlesAndKits?.kits]);

	useEffect(() => {
		if (bundlesAndKits?.bundle) {
			const priceWithTools =
				calculateKitPrice(selectedSize, bundlesAndKits?.bundle) +
				addedToolPrice;

			setCalcPrice(priceWithTools);

			const dataForFooter: AddToCartProps = {
				calculatedPrice: priceWithTools,
				selectedKit,
				bundle: bundlesAndKits?.bundle,
				selectedSize,
				selectedTools,
			};
			emitter.emit('footerBundleData', dataForFooter);
		}
	}, [selectedSize, bundlesAndKits?.bundle, selectedTools, selectedKit]);

	return {
		bundle: bundlesAndKits?.bundle,
		kits: bundlesAndKits?.kits,
		shownImageSrc,
		selectedKit,
		selectedSize,
		selectedTools,
		calcPrice,
		isLoading,
		tools,
		setShownImageSrc,
		setSelectedKit,
		setSelectedSize,
		setSelectedTools,
		setAddedToolPrice,
	};
};

export default useBundleView;
