'use client';
import { isEqual, uniqWith } from 'lodash';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

import CartConfirmation from './cartConfirmation';
import { AddToCartProps } from './pcBundleActions';
import CartButtonAnimation from './cartButtonAnimation';

import ButtonShine from '@/commons/animations/buttonShine';
import { Dialog, DialogTrigger } from '@/components/ui/dialog';
import { ToolsParser } from '@/models/interfaces/dbInterfaces/tools';
import { LocalStorageCart } from '@/models/interfaces/localStorageCart';
import calculateKitPrice from '@/models/utils/commonFunctions/calculateKitPrice';
import { SewingKitItemParser } from '@/models/interfaces/dbInterfaces/sewingKitItem';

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
	selectedKit,
	selectedSize,
	selectedTools,
}) => {
	const itemsToAddToCart: LocalStorageCart[] = [
		{
			itemId: selectedKit?.[SewingKitItemParser.ID],
			color: selectedKit?.[SewingKitItemParser.COLOR],
			size: selectedSize,
			price: calculateKitPrice(selectedSize, bundle),
		},
	];

	const toolsToAddToCart: LocalStorageCart[] = selectedTools.map((tool) => ({
		itemId: tool[ToolsParser.ID],
		price: tool[ToolsParser.MARKUP_PRICE],
	}));

	const fullAddedToCart = [...itemsToAddToCart, ...toolsToAddToCart];
	const [isAdded, setIsAdded] = useState<boolean>(false);
	const [isOpen, setIsOpen] = useState<boolean>(false);

	useEffect(() => {
		if (!isAdded) {
			setIsOpen(false);
			return;
		};

		handleAddToCart(fullAddedToCart);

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
				selectedKit={selectedKit}
				selectedSize={selectedSize}
				selectedTools={selectedTools}
			/>
		</Dialog>
	);
};

export default CartActionButton;
