'use client';
import { isEqual, uniqWith } from 'lodash';

import CartConfirmation from './cartConfirmation';
import { AddToCartProps } from './pcBundleActions';

import { Dialog, DialogTrigger } from '@/components/ui/dialog';
import { ToolsParser } from '@/models/interfaces/dbInterfaces/tools';
import { LocalStorageCart } from '@/models/interfaces/localStorageCart';
import calculateKitPrice from '@/models/utils/commonFunctions/calculateKitPrice';
import { SewingKitItemParser } from '@/models/interfaces/dbInterfaces/sewingKitItem';
import ButtonShine from '@/commons/animations/buttonShine';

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

	return (
		<Dialog>
			<DialogTrigger
				asChild
				variant='secondary'
				onClick={() => handleAddToCart(fullAddedToCart)}
				className='w-full pc:h-full pc:text-2xl hover:scale-105 transition-transform origin-top-left'
			>
				<ButtonShine>{addToCart}</ButtonShine>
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
