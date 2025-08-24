'use client';
import CheckoutItem from '@/commons/checkoutItem/checkoutItem';

import useCartItems from './useCartItems';
import { Button } from '@/commons/button/button';
import Link from 'next/link';
import { URL_home } from '@/models/utils/urlPaths';

const subTotal = 'Sub total';
const cartEmpty = 'Cart is empty';
const checkout = 'Checkout';
const continueShopping = 'Continue shopping';

const CartItems: React.FC = () => {
	const {
		cartKits,
		cartTools,
		kits,
		tools,
		totalPrice,
		isKitsLoading,
		isBundleLoading,
		correspondingBundle,
	} = useCartItems();

	return (
		<div className='flex flex-col m-10'>
			{isKitsLoading || isBundleLoading ? (
				<p>loading</p>
			) : (
				<>
					{!!cartKits?.length || !!cartTools?.length ? (
						<div className='flex flex-col gap-10'>
							{kits.map((kit) => {
								const correspondingSize = cartKits.find(
									(cartKit) => cartKit.itemId === kit.id
								)?.size;

								const bundle = correspondingBundle(kit);
								return (
									<div key={kit.id}>
										{bundle && correspondingSize && (
											<CheckoutItem
												kit={{
													bundle,
													selectedKit: kit,
													selectedSize:
														correspondingSize,
												}}
											/>
										)}
									</div>
								);
							})}
							{tools.map((tool) => (
								<CheckoutItem
									tool={tool}
									key={tool.id}
								/>
							))}
							<div className='mb-10 flex justify-center items-start gap-5'>
								<div className='flex justify-center items-center gap-2 pt-2'>
									{subTotal}:{' '}
									<span className='text-xl'>
										${totalPrice}
									</span>
								</div>
								<div className='flex flex-col justify-center items-center gap-2'>
									<Button>{checkout}</Button>
									<Link href={URL_home}>
										<Button>{continueShopping}</Button>
									</Link>
								</div>
							</div>
						</div>
					) : (
						<div className='flex justify-center items-center gap-3 h-[80vh] w-full flex-col'>
							<span>{cartEmpty}</span>
							<Link href={URL_home}>
								<Button>{continueShopping}</Button>
							</Link>
						</div>
					)}
				</>
			)}
		</div>
	);
};

export default CartItems;
