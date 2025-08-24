'use client';
import { useEffect, useState } from 'react';

import useGetData from '@/models/utils/db/getData';
import { TableNames } from '@/models/interfaces/tableNames';
import { emitter } from '@/models/utils/eventEmitter/emitter';
import { Tools, ToolsParser } from '@/models/interfaces/tools';
import { LocalStorageCart } from '@/models/interfaces/localStorageCart';
import {
	SewingKitItem,
	SewingKitItemParser,
} from '@/models/interfaces/sewingKitItem';
import {
	ShopItemsBundle,
	ShopItemsBundleParser,
} from '@/models/interfaces/shopItemBundle';

const useCartItems = () => {
	const [cartKits, setCartKits] = useState<LocalStorageCart[]>([]);
	const [cartTools, setCartTools] = useState<LocalStorageCart[]>([]);
	const [totalPrice, setTotalPrice] = useState<number>(0);

	const [kits, setKits] = useState<SewingKitItem[]>([]);
	const [bundles, setBundles] = useState<ShopItemsBundle[]>([]);
	const [tools, setTools] = useState<Tools[]>([]);

	const { getData: getKits, isLoading: isKitsLoading } =
		useGetData<SewingKitItem>(TableNames.SEWING_KIT_ITEMS);
	const { getData: getBundles, isLoading: isBundleLoading } =
		useGetData<ShopItemsBundle>(TableNames.SHOP_ITEM_BUNDLES);
	const { getData: getTools } = useGetData<Tools>(TableNames.TOOLS);

	const calculateTotalPrice = () => {
		if (!!cartKits.length || cartTools.length) {
			const kitsPrice = cartKits.reduce((accumulator, cartKit) => {
				return accumulator + cartKit.price;
			}, 0);
			const toolsPrice = cartTools.reduce(
				(accumulator, cartTool) => accumulator + cartTool.price,
				0
			);

			setTotalPrice(kitsPrice);

			return kitsPrice + toolsPrice;
		}
		return 0;
	};

	useEffect(() => {
		const updateOnLocalStorageChange = () => {
			const localStorageCart = localStorage.getItem('Cart');
			const cartItems: LocalStorageCart[] =
				localStorageCart && JSON.parse(localStorageCart);

			const findCartKits: LocalStorageCart[] =
				cartItems && cartItems.filter((item) => item.color);
			const findCartTools: LocalStorageCart[] =
				cartItems && cartItems?.filter((item) => !item.color);

			setCartKits(findCartKits);
			setCartTools(findCartTools);
		};

		updateOnLocalStorageChange();

		window.addEventListener(
			'localStorageChange',
			updateOnLocalStorageChange
		);
		return () => {
			window.removeEventListener(
				'localStorageChange',
				updateOnLocalStorageChange
			);
		};
	}, []);

	useEffect(() => {
		if (cartKits?.length) {
			const fetchKits = async () => {
				const cartKitsIds = cartKits.map((cartKit) => cartKit.itemId);
				const findKits = await getKits({
					where: { [SewingKitItemParser.ID]: cartKitsIds },
				});
				setKits(findKits);
			};

			fetchKits();
		}
	}, [cartKits]);

	useEffect(() => {
		if (kits) {
			const fetchBundles = async () => {
				const bundleIds = kits.map(
					(kit) => kit[SewingKitItemParser.BUNDLE_ID]
				);
				const findBundles = await getBundles({
					where: { [ShopItemsBundleParser.ID]: bundleIds },
				});
				setBundles(findBundles);
			};

			fetchBundles();
			emitter.emit('footerCartData', calculateTotalPrice());
		}
	}, [kits]);

	useEffect(() => {
		const fetchTools = async () => {
			const cartToolsIds = cartTools?.map((tool) => tool.itemId);
			const findTools = await getTools({
				where: { [ToolsParser.ID]: cartToolsIds },
				returnFields: [
					ToolsParser.ID,
					ToolsParser.SRC,
					ToolsParser.TITLE,
					ToolsParser.MARKUP_PRICE,
				],
			});
			setTools(findTools);
		};

		fetchTools();
	}, [cartTools,cartKits]);

	const correspondingBundle = (kit: SewingKitItem) => {
		const findBundle = bundles.find(
			(bundle) =>
				bundle[ShopItemsBundleParser.ID] ===
				kit[SewingKitItemParser.BUNDLE_ID]
		);
		return findBundle;
	};

	return {
		cartKits,
		cartTools,
		kits,
		bundles,
		tools,
		totalPrice,
		isKitsLoading,
		isBundleLoading,
		correspondingBundle,
	};
};

export default useCartItems;
