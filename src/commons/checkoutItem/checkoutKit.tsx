import { Trash } from 'lucide-react';

import Card from '@/components/browse/items/card';
import { LocalStorageCart } from '@/models/interfaces/localStorageCart';
import calculateKitPrice from '@/models/utils/commonFunctions/calculateKitPrice';
import {
	SewingKitItem,
	SewingKitItemParser,
} from '@/models/interfaces/dbInterfaces/sewingKitItem';
import {
	ShopItemsBundle,
	ShopItemsBundleParser,
} from '@/models/interfaces/dbInterfaces/shopItemBundle';

import { Button } from '../../components/ui/button';

interface Props {
	bundle: ShopItemsBundle;
	selectedKit: SewingKitItem;
	selectedSize: string;
}

const CheckoutKit: React.FC<Props> = ({
	bundle,
	selectedKit,
	selectedSize,
}) => {
	const kitPrice = calculateKitPrice(selectedSize, bundle);

	const handleRemoveItem = () => {
		const localStorageCart = localStorage.getItem('Cart');
		const parsedCart: LocalStorageCart[] =
			localStorageCart && JSON.parse(localStorageCart);
		const removeItem = parsedCart.filter(
			(cartItem) =>
				cartItem.itemId !== selectedKit[SewingKitItemParser.ID]
		);
		localStorage.setItem('Cart', JSON.stringify(removeItem));
		window.dispatchEvent(new Event('localStorageChange'));
	};

	return (
		<div className='flex gap-5 p-10 bg-gray-300'>
			<Card
				bundleId={bundle[ShopItemsBundleParser.ID]}
				displayedKit={selectedKit?.[SewingKitItemParser.SRC]}
				className='w-full'
			/>
			<div>
				<div className='text-xl'>
					{bundle[ShopItemsBundleParser.TITLE]}
				</div>
				<div>${kitPrice}</div>
				<div>{selectedSize}</div>
				<div>{selectedKit[SewingKitItemParser.COLOR]}</div>
			</div>
			<div>
				<Button onClick={handleRemoveItem}>
					<Trash />
				</Button>
			</div>
		</div>
	);
};

export default CheckoutKit;
