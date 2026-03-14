'use client';
import { isEqual, uniqWith } from 'lodash';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

import CartConfirmation from './cartConfirmation';
import { AddToCartProps } from './pcBundleActions';
import CartButtonAnimation from './cartButtonAnimation';

import ButtonShine from '@/commons/animations/buttonShine';
import { Dialog, DialogTrigger } from '@/components/ui/dialog';
import { LocalStorageCart } from '@/models/interfaces/localStorageCart';
import calculateItemPrice from '@/models/utils/commonFunctions/calculateItemPrice';
import { ItemParser } from '@/models/interfaces/dbInterfaces/item';

const addToCart = 'Add to cart';

const handleAddToCart = (addItemsToCart: LocalStorageCart[]) => {
	const localStorageCart = localStorage.getItem('Cart');
	const cartOfItems: LocalStorageCart[] = localStorageCart
		? JSON.parse(localStorageCart)
		: [];

	const updatedCart = uniqWith([...cartOfItems, ...addItemsToCart], isEqual);
	localStorage.setItem('Cart', JSON.stringify(updatedCart));
};

const CartActionButton: React.FC<AddToCartProps> = ({
	bundle,
	calculatedPrice,
	selectedItem,
	selectedSize,
}) => {
	const itemsToAddToCart: LocalStorageCart[] = [
		{
			itemId: selectedItem?.[ItemParser.ID],
			color: selectedItem?.[ItemParser.COLOR],
			size: selectedSize,
			price: calculateItemPrice(selectedSize, bundle),
		},
	];

	const [isAdded, setIsAdded] = useState<boolean>(false);
	const [isOpen, setIsOpen] = useState<boolean>(false);

	useEffect(() => {
		if (!isAdded) {
			setIsOpen(false);
			return;
		};

		handleAddToCart(itemsToAddToCart);

		const timer = setTimeout(() => {
			setIsOpen(true);
		}, 2000);

		return () => clearTimeout(timer);
	}, [isAdded]);

	return (
		<Dialog
			open={isOpen}
			onOpenChange={setIsAdded}
		>
			<DialogTrigger
				asChild
				variant='secondary'
				className='w-full pc:h-full pc:text-2xl hover:scale-105 transition-transform origin-top-left'
			>
				<ButtonShine>
					<AnimatePresence>
						{isAdded ? (
							<CartButtonAnimation isAdded={isAdded}/>
						) : (
							<motion.span
								key='action-button-cart-text'
								exit={{ scale: 0 }}
								initial={{ scale: 0 }}
								animate={{ scale: 1 }}
								className='absolute'
							>
								{addToCart}
							</motion.span>
						)}
					</AnimatePresence>
				</ButtonShine>
			</DialogTrigger>
			<CartConfirmation
				calculatedPrice={calculatedPrice}
				selectedItem={selectedItem}
				selectedSize={selectedSize}
			/>
		</Dialog>
	);
};

export default CartActionButton;
