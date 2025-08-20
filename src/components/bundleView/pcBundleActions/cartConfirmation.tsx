import { Button } from '@/commons/button/button';
import CheckoutItem from '@/commons/checkoutItem/checkoutItem';
import {
	DialogClose,
	DialogContent,
	DialogHeader,
	DialogTitle,
} from '@/components/ui/dialog';
import { SewingKitItem } from '@/models/interfaces/sewingKitItem';
import {
	ShopItemsBundle,
	ShopItemsBundleParser,
} from '@/models/interfaces/shopItemBundle';
import { URL_cart } from '@/models/utils/urlPaths';
import Link from 'next/link';

const addedToCart = 'Added to your cart';

interface Props {
	calculatedPrice: number;
	bundle: ShopItemsBundle;
	selectedKit: SewingKitItem;
	selectedSize: string;
	selectedToolsIds: string[];
}

const CartConfirmation: React.FC<Props> = ({
	calculatedPrice,
	bundle,
	selectedKit,
	selectedSize,
	selectedToolsIds,
}) => {
	return (
		<DialogContent
			aria-description='added to cart'
			className='bg-transparent border-0'
		>
			{addedToCart}
			<CheckoutItem
				kit={{
					bundle: bundle,
					selectedKit: selectedKit,
					selectedSize: selectedSize,
				}}
			/>
			<span>{calculatedPrice}$</span>
			<Link href={URL_cart}>
				<Button>View Cart</Button>
			</Link>
		</DialogContent>
	);
};

export default CartConfirmation;
