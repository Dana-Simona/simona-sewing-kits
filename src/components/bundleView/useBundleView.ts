import { useParams } from 'next/navigation';
import { useState, useEffect } from 'react';

import useGetData from '@/models/utils/db/getData';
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
import calculateKitPrice from '@/models/utils/commonFunctions/calculateKitPrice';
import { Tools, ToolsParser } from '@/models/interfaces/tools';

const useBundleView = () => {
	const bundleId = useParams()?.bundleId;
	const { getData: getBundle, isLoading: isBundleLoading } =
		useGetData<ShopItemsBundle>(TableNames.SHOP_ITEM_BUNDLES);
	const { getData: getKits, isLoading: isKitsLoading } =
		useGetData<SewingKitItem>(TableNames.SEWING_KIT_ITEMS);
	const { getData: getTools } = useGetData<Tools>(TableNames.TOOLS);

	const [bundle, setBundle] = useState<ShopItemsBundle>();
	const [kits, setKits] = useState<SewingKitItem[]>([]);
	const [tools, setTools] = useState<Tools[]>([]);
	const [shownImageSrc, setShownImageSrc] = useState<string>('');

	const [selectedKit, setSelectedKit] = useState<SewingKitItem>(kits[0]);
	const [selectedSize, setSelectedSize] = useState<string>('m');
	const [selectedTools, setSelectedTools] = useState<Tools[]>([]);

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
			const getToolsFromBundle = async () => {
				const findTools = await getTools({
					where: {
						[ToolsParser.ID]:
							bundle?.[ShopItemsBundleParser.TOOLS_ID_NEEDED],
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

				setTools(findTools);
			};
			getToolsFromBundle();
		}
	}, [bundle]);

	useEffect(() => {
		if (bundle) {
			const priceWithTools =
				calculateKitPrice(selectedSize, bundle) + addedToolPrice;

			setCalcPrice(priceWithTools);

			const dataForFooter: AddToCartProps = {
				calculatedPrice: priceWithTools,
				selectedKit,
				bundle,
				selectedSize,
				selectedTools,
			};
			emitter.emit('footerBundleData', dataForFooter);
		}
	}, [selectedSize, bundle, selectedTools, selectedKit]);

	return {
		bundle,
		kits,
		shownImageSrc,
		selectedKit,
		selectedSize,
		selectedTools,
		calcPrice,
		isKitsLoading,
		isBundleLoading,
		tools,
		setShownImageSrc,
		setSelectedKit,
		setSelectedSize,
		setSelectedTools,
		setAddedToolPrice,
	};
};

export default useBundleView;
