'use client';
import { useEffect, useState } from 'react';

import useGetData from '@/models/utils/db/getData';
import { TableNames } from '@/models/interfaces/tableNames';
import CheckoutItem from '@/commons/checkoutItem/checkoutItem';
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

const CartItems: React.FC = () => {
	const [cartKits, setCartKits] = useState<LocalStorageCart[]>([]);
	const [cartTools, setCartTools] = useState<LocalStorageCart[]>([]);

	const [kits, setKits] = useState<SewingKitItem[]>([]);
	const [bundles, setBundles] = useState<ShopItemsBundle[]>([]);
	const [tools, setTools] = useState<Tools[]>([]);

	const { getData: getKits } = useGetData<SewingKitItem>(
		TableNames.SEWING_KIT_ITEMS
	);
	const { getData: getBundles } = useGetData<ShopItemsBundle>(
		TableNames.SHOP_ITEM_BUNDLES
	);
	const { getData: getTools } = useGetData<Tools>(TableNames.TOOLS);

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
		}
	}, [kits]);

	useEffect(() => {
		const fetchTools = async () => {
			const cartToolsIds = cartTools.map((tool) => tool.itemId);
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
	}, [cartTools]);

	return (
		<div className='flex flex-col m-10'>
			{!!cartKits?.length || !!cartTools?.length ? (
				<div className='flex flex-col gap-10'>
					{kits.map((kit) => {
						const correspondingBundle = bundles?.find(
							(bundle) =>
								bundle[ShopItemsBundleParser.ID] ===
								kit[SewingKitItemParser.BUNDLE_ID]
						);
						const correspondingSize = cartKits.find(
							(cartKit) =>
								cartKit.itemId === kit[SewingKitItemParser.ID]
						)?.size;

						return (
							<div key={kit[SewingKitItemParser.ID]}>
								{correspondingBundle && correspondingSize && (
									<CheckoutItem
										kit={{
											bundle: correspondingBundle,
											selectedKit: kit,
											selectedSize: correspondingSize,
										}}
									/>
								)}
							</div>
						);
					})}
					{tools.map((tool) => (
						<CheckoutItem
							tool={tool}
							key={tool[ToolsParser.ID]}
						/>
					))}
				</div>
			) : (
				<span>Cart is empty</span>
			)}
		</div>
	);
};

export default CartItems;
