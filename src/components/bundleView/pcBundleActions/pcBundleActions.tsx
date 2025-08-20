'use client'
import { cn } from '@/lib/utils';
import { Button } from '@/commons/button/button';
import { Dialog, DialogTrigger } from '@/components/ui/dialog';
import { ShopItemsBundle } from '@/models/interfaces/shopItemBundle';
import {
	SewingKitItem,
	SewingKitItemParser,
} from '@/models/interfaces/sewingKitItem';

import CartConfirmation from './cartConfirmation';
import { LocalStorageCart } from '@/models/interfaces/localStorageCart';

const addToCart = 'Add to cart';

export interface AddToCartProps {
	calculatedPrice: number;
	bundle: ShopItemsBundle;
	selectedKit: SewingKitItem;
	selectedSize: string;
	selectedToolsIds: string[];
}

interface Props {
	className?: string;
}

const PcBundleActions: React.FC<AddToCartProps & Props> = ({
	calculatedPrice,
	bundle,
	selectedKit,
	selectedSize,
	selectedToolsIds,
	className,
}) => {
	const itemsToAddToCart: LocalStorageCart[] = [
		{
			itemId: selectedKit?.[SewingKitItemParser.ID],
			color: selectedKit?.[SewingKitItemParser.COLOR],
			size: selectedSize,
		},
	];

	const toolsToAddToCart: LocalStorageCart[] = selectedToolsIds.map((toolId) => ({
		itemId: toolId,
	}));

	const fullAddedToCart = [...itemsToAddToCart, ...toolsToAddToCart];

	const handleAddToCart = (addIdsToCart: LocalStorageCart[]) => {
		const localStorageCart = localStorage.getItem('Cart');
		const cartOfItems: LocalStorageCart[] = localStorageCart
			? JSON.parse(localStorageCart)
			: [];

		const updatedCart = [...cartOfItems, ...addIdsToCart];
		localStorage.setItem('Cart', JSON.stringify(updatedCart));
	};

	return (
		<div className={cn('justify-between px-4 items-center', className)}>
			<Dialog>
				<DialogTrigger>
					<Button
						className='laptop:hover:scale-105'
						onClick={() => handleAddToCart(fullAddedToCart)}
					>
						{addToCart}
					</Button>
				</DialogTrigger>
				<CartConfirmation
					calculatedPrice={calculatedPrice}
					bundle={bundle}
					selectedKit={selectedKit}
					selectedSize={selectedSize}
					selectedToolsIds={selectedToolsIds}
				/>
			</Dialog>
			<p>{calculatedPrice}$</p>
		</div>
	);
};

export default PcBundleActions;
