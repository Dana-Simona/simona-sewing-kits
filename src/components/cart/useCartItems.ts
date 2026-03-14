'use client';
import { useEffect, useState } from 'react';

import useGetData from '@/models/utils/db/useGetData';
import { TableNames } from '@/models/interfaces/dbInterfaces/tableNames';
import { emitter } from '@/models/utils/eventEmitter/emitter';
import { LocalStorageCart } from '@/models/interfaces/localStorageCart';
import {
	Item,
	ItemParser,
} from '@/models/interfaces/dbInterfaces/item';

const useCartItems = () => {
	const [cartItems, setCartItems] = useState<LocalStorageCart[]>([]);
	const [cartTools, setCartTools] = useState<LocalStorageCart[]>([]);
	const [totalPrice, setTotalPrice] = useState<number>(0);

	const cartItemsIds = cartItems
		? cartItems.map((cartItem) => cartItem.itemId)
		: [];
		//TODO: check if necessary
	// const cartToolsIds = cartTools
	// 	? cartTools.map((cartTool) => cartTool.itemId)
	// 	: [];

	const {
		data: fullItems,
		isLoading: isItemsLoading,
		refetch: refetchItems,
	} = useGetData<Item>(TableNames.ITEMS, {
		where: { [ItemParser.ID]: cartItemsIds },
	});

	useEffect(() => {
		refetchItems();
	}, [cartItems]);

	useEffect(() => {
		const updateOnLocalStorageChange = () => {
			const localStorageCart = localStorage.getItem('Cart');
			const cartItems: LocalStorageCart[] =
				localStorageCart && JSON.parse(localStorageCart);

			const findCartItems: LocalStorageCart[] =
				cartItems && cartItems.filter((item) => item.color);
			const findCartTools: LocalStorageCart[] =
				cartItems && cartItems?.filter((item) => !item.color);

			setCartItems(findCartItems);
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
		if (fullItems) {
			emitter.emit('footerCartData', totalPrice);
		}
		if (!!cartItems.length || !!cartTools.length) {
			const itemsPrice = cartItems.reduce((accumulator, cartItem) => {
				return accumulator + cartItem.price;
			}, 0);
			const toolsPrice = cartTools.reduce(
				(accumulator, cartTool) => accumulator + cartTool.price,
				0
			);

			setTotalPrice(Math.round((itemsPrice + toolsPrice) * 100) / 100);
		}
	}, [fullItems, cartItems, cartTools]);

	return {
		cartItems,
		cartTools,
		items: fullItems,
		totalPrice,
		isItemsLoading,
	};
};

export default useCartItems;
