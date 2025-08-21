'use client';
import Link from 'next/link';

import { Button } from '@/commons/button/button';
import { URL_cart } from '@/models/utils/urlPaths';
import { DialogContent } from '@/components/ui/dialog';
import { Tools, ToolsParser } from '@/models/interfaces/tools';
import CheckoutItem from '@/commons/checkoutItem/checkoutItem';
import { SewingKitItem } from '@/models/interfaces/sewingKitItem';
import { ShopItemsBundle } from '@/models/interfaces/shopItemBundle';

const addedToCart = 'Added to your cart';

interface Props {
	calculatedPrice: number;
	bundle: ShopItemsBundle;
	selectedKit: SewingKitItem;
	selectedSize: string;
	selectedTools: Tools[];
}

const CartConfirmation: React.FC<Props> = ({
	calculatedPrice,
	bundle,
	selectedKit,
	selectedSize,
	selectedTools,
}) => {
	return (
		<DialogContent
			aria-description='added to cart'
			className='bg-transparent border-0 h-5/6 overflow-auto'
		>
			<span className='bg-primaryColor rounded-full text-white text-center'>
				{addedToCart}
			</span>
			<CheckoutItem
				kit={{
					bundle: bundle,
					selectedKit: selectedKit,
					selectedSize: selectedSize,
				}}
			/>
			{selectedTools.map((tool) => (
				<CheckoutItem
					tool={tool}
					key={tool[ToolsParser.ID]}
				/>
			))}
			<span>{calculatedPrice}$</span>
			<Link href={URL_cart}>
				<Button>View Cart</Button>
			</Link>
		</DialogContent>
	);
};

export default CartConfirmation;
