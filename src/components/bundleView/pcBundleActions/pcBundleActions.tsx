import { isEqual, uniqWith } from 'lodash';

import { cn } from '@/lib/utils';
import { Dialog, DialogTrigger } from '@/components/ui/dialog';
import { LocalStorageCart } from '@/models/interfaces/localStorageCart';
import { Tools, ToolsParser } from '@/models/interfaces/dbInterfaces/tools';
import {
	ShopItemsBundle,
} from '@/models/interfaces/dbInterfaces/shopItemBundle';
import calculateKitPrice from '@/models/utils/commonFunctions/calculateKitPrice';
import {
	SewingKitItem,
	SewingKitItemParser,
} from '@/models/interfaces/dbInterfaces/sewingKitItem';

import CartConfirmation from './cartConfirmation';
import LikeActionButton from './likeActionButton';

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

const BundleActions: React.FC<AddToCartProps & Props> = ({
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
		<div
			className={cn(
				'justify-between px-5 items-center flex gap-2 -mx-20 laptop:mx-0 laptop:',
				className
			)}
		>
			<LikeActionButton selectedKit={selectedKit} />
			<Dialog>
				<DialogTrigger
					variant='secondary'
					onClick={() => handleAddToCart(fullAddedToCart)}
					className='w-full'
				>
					{addToCart}
				</DialogTrigger>
				<CartConfirmation
					calculatedPrice={calculatedPrice}
					selectedKit={selectedKit}
					selectedSize={selectedSize}
					selectedTools={selectedTools}
				/>
			</Dialog>
		</div>
	);
};

export default BundleActions;
