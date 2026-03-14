import { Trash } from 'lucide-react';

import Card from '@/components/browse/items/card';
import { LocalStorageCart } from '@/models/interfaces/localStorageCart';
import calculateItemPrice from '@/models/utils/commonFunctions/calculateItemPrice';
import {
	Item,
	ItemParser,
} from '@/models/interfaces/dbInterfaces/item';
import {
	Bundle,
	BundleParser,
} from '@/models/interfaces/dbInterfaces/bundle';

import { Button } from '../../components/ui/button';

interface Props {
	bundle: Bundle;
	selectedKit: Item;
	selectedSize: string;
}

const CheckoutKit: React.FC<Props> = ({
	bundle,
	selectedKit,
	selectedSize,
}) => {
	const kitPrice = calculateItemPrice(selectedSize, bundle);

	const handleRemoveItem = () => {
		const localStorageCart = localStorage.getItem('Cart');
		const parsedCart: LocalStorageCart[] =
			localStorageCart && JSON.parse(localStorageCart);
		const removeItem = parsedCart.filter(
			(cartItem) =>
				cartItem.itemId !== selectedKit[ItemParser.ID]
		);
		localStorage.setItem('Cart', JSON.stringify(removeItem));
		window.dispatchEvent(new Event('localStorageChange'));
	};

	return (
		<div className='flex gap-5 p-10 bg-gray-300'>
			<Card
				bundleId={bundle[BundleParser.ID]}
				displayedItem={selectedKit?.[ItemParser.SRC]}
				className='w-full'
			/>
			<div>
				<div className='text-xl'>
					{bundle[BundleParser.TITLE]}
				</div>
				<div>${kitPrice}</div>
				<div>{selectedSize}</div>
				<div>{selectedKit[ItemParser.COLOR]}</div>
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
