'use client';
import { useEffect, useState } from 'react';

import useGetData from '@/models/utils/db/useGetData';
import { TableNames } from '@/models/interfaces/dbInterfaces/tableNames';
import { emitter } from '@/models/utils/eventEmitter/emitter';
import { Tools, ToolsParser } from '@/models/interfaces/dbInterfaces/tools';
import { LocalStorageCart } from '@/models/interfaces/localStorageCart';
import {
	SewingKitItem,
	SewingKitItemParser,
} from '@/models/interfaces/dbInterfaces/sewingKitItem';

const useCartItems = () => {
	const [cartKits, setCartKits] = useState<LocalStorageCart[]>([]);
	const [cartTools, setCartTools] = useState<LocalStorageCart[]>([]);
	const [totalPrice, setTotalPrice] = useState<number>(0);

	const cartKitsIds = cartKits
		? cartKits.map((cartKit) => cartKit.itemId)
		: [];
	const cartToolsIds = cartTools
		? cartTools.map((cartTool) => cartTool.itemId)
		: [];

	const {
		data: fullKits,
		isLoading: isKitsLoading,
		refetch: refetchKits,
	} = useGetData<SewingKitItem>(TableNames.SEWING_KIT_ITEMS, {
		where: { [SewingKitItemParser.ID]: cartKitsIds },
	});
	const { data: tools, refetch: refetchTools } = useGetData<Tools>(
		TableNames.TOOLS,
		{
			where: {
				[ToolsParser.ID]: cartToolsIds,
				[ToolsParser.IS_NEGOTIABLE]: true,
			},
			returnFields: [
				ToolsParser.ID,
				ToolsParser.IN_STOCK,
				ToolsParser.MARKUP_PRICE,
				ToolsParser.SRC,
				ToolsParser.TITLE,
			],
		}
	);

	useEffect(() => {
		refetchTools();
	}, [cartTools]);

	useEffect(() => {
		refetchKits();
	}, [cartKits]);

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
		if (fullKits) {
			emitter.emit('footerCartData', totalPrice);
		}
		if (!!cartKits.length || !!cartTools.length) {
			const kitsPrice = cartKits.reduce((accumulator, cartKit) => {
				return accumulator + cartKit.price;
			}, 0);
			const toolsPrice = cartTools.reduce(
				(accumulator, cartTool) => accumulator + cartTool.price,
				0
			);

			setTotalPrice(Math.round((kitsPrice + toolsPrice) * 100) / 100);
		}
	}, [fullKits, cartKits, cartTools]);

	return {
		cartKits,
		cartTools,
		kits: fullKits,
		tools,
		totalPrice,
		isKitsLoading,
	};
};

export default useCartItems;
