'use client';
import Link from 'next/link';

import { Button } from '@/commons/button/button';
import { URL_cart } from '@/models/utils/urlPaths';
import { Tools, ToolsParser } from '@/models/interfaces/dbInterfaces/tools';
import CheckoutItem from '@/commons/checkoutItem/checkoutItem';
import { SewingKitItem } from '@/models/interfaces/dbInterfaces/sewingKitItem';
import { DialogContent, DialogTitle } from '@/components/ui/dialog';

const addedToCart = 'Added to your cart';

interface Props {
	calculatedPrice: number;
	selectedKit: SewingKitItem;
	selectedSize: string;
	selectedTools: Tools[];
}

const CartConfirmation: React.FC<Props> = ({
	calculatedPrice,
	selectedKit,
	selectedSize,
	selectedTools,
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
				kit={{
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
