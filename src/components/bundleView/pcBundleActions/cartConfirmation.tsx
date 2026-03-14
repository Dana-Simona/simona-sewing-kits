'use client';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { URL_cart } from '@/models/utils/urlPaths';
import CheckoutItem from '@/commons/checkoutItem/checkoutItem';
import { Item } from '@/models/interfaces/dbInterfaces/item';
import { DialogContent, DialogTitle } from '@/components/ui/dialog';

const addedToCart = 'Added to your cart';

interface Props {
	calculatedPrice: number;
	selectedItem: Item;
	selectedSize: string;
}

const CartConfirmation: React.FC<Props> = ({
	calculatedPrice,
	selectedItem,
	selectedSize,
}) => {
	return (
		<DialogContent
			aria-describedby={undefined}
			className='bg-transparent border-0 h-5/6 overflow-auto'
		>
			<DialogTitle className='bg-primary-color rounded-full text-white text-center flex justify-center items-center'>
				{addedToCart}
			</DialogTitle>
			<CheckoutItem
				item={{
					selectedItem: selectedItem,
					selectedSize: selectedSize,
				}}
			/>
			<span>{calculatedPrice}$</span>
			<Link
				href={URL_cart}
				className='w-fit'
			>
				<Button>View Cart</Button>
			</Link>
		</DialogContent>
	);
};

export default CartConfirmation;
