'use client';
import { isEqual, uniqWith } from 'lodash';

import { cn } from '@/lib/utils';
import { Tools, ToolsParser } from '@/models/interfaces/dbInterfaces/tools';
import { Dialog, DialogTrigger } from '@/components/ui/dialog';
import { ShopItemsBundle } from '@/models/interfaces/dbInterfaces/shopItemBundle';
import { LocalStorageCart } from '@/models/interfaces/localStorageCart';
import calculateKitPrice from '@/models/utils/commonFunctions/calculateKitPrice';
import {
	SewingKitItem,
	SewingKitItemParser,
} from '@/models/interfaces/dbInterfaces/sewingKitItem';

import CartConfirmation from './cartConfirmation';

const addToCart = 'Add to cart';

export interface AddToCartProps {
	calculatedPrice: number;
	bundle: ShopItemsBundle;
	selectedKit: SewingKitItem;
	selectedSize: string;
	selectedTools: Tools[];
}

interface Props {
	className?: string;
}

const PcBundleActions: React.FC<AddToCartProps & Props> = ({
	calculatedPrice,
	bundle,
	selectedKit,
	selectedSize,
	selectedTools,
	className,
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

	const handleAddToCart = (addItemsToCart: LocalStorageCart[]) => {
		const localStorageCart = localStorage.getItem('Cart');
		const cartOfItems: LocalStorageCart[] = localStorageCart
			? JSON.parse(localStorageCart)
			: [];

		const updatedCart = uniqWith(
			[...cartOfItems, ...addItemsToCart],
			isEqual
		);
		localStorage.setItem('Cart', JSON.stringify(updatedCart));
	};

	return (
		<div className={cn('justify-between px-4 items-center', className)}>
			<Dialog>
				<DialogTrigger>
					<div
						className='laptop:hover:scale-10 bg-primary-color p-2 px-4 rounded-full'
						onClick={() => handleAddToCart(fullAddedToCart)}
					>
						{addToCart}
					</div>
				</DialogTrigger>
				<CartConfirmation
					calculatedPrice={calculatedPrice}
					selectedKit={selectedKit}
					selectedSize={selectedSize}
					selectedTools={selectedTools}
				/>
			</Dialog>
			<p>${calculatedPrice}</p>
		</div>
	);
};

export default PcBundleActions;
