import CheckoutItem from '@/commons/checkoutItem/checkoutItem';
import {
	DialogContent,
	DialogHeader,
	DialogTitle,
} from '@/components/ui/dialog';
import { SewingKitItem } from '@/models/interfaces/sewingKitItem';
import {
	ShopItemsBundle,
	ShopItemsBundleParser,
} from '@/models/interfaces/shopItemBundle';

const addedToCart = ' was added to your cart';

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
		<DialogContent aria-description='added to cart'>
			<DialogHeader>
				<DialogTitle>
					{bundle[ShopItemsBundleParser.TITLE]}
					{addedToCart}
				</DialogTitle>
			</DialogHeader>
			<CheckoutItem
				calculatedPrice={calculatedPrice}
				bundle={bundle}
				selectedKit={selectedKit}
				selectedSize={selectedSize}
				selectedToolsIds={selectedToolsIds}
			/>
		</DialogContent>
	);
};

export default CartConfirmation;
