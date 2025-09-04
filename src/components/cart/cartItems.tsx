'use client';
import Link from 'next/link';

import { Button } from '@/commons/button/button';
import { URL_home } from '@/models/utils/urlPaths';
import CheckoutItem from '@/commons/checkoutItem/checkoutItem';
import { SewingKitItemParser } from '@/models/interfaces/dbInterfaces/sewingKitItem';

import useCartItems from './useCartItems';

const subTotal = 'Sub total';
const cartEmpty = 'Cart is empty';
const checkout = 'Checkout';
const continueShopping = 'Continue shopping';

const CartItems: React.FC = () => {
	const { cartKits, cartTools, kits, tools, totalPrice, isKitsLoading } =
		useCartItems();

	return (
		<div className='flex flex-col m-10'>
			{isKitsLoading ? (
				<p>loading</p>
			) : (
				<>
					{!!cartKits?.length || !!cartTools?.length ? (
						<div className='flex flex-col gap-10'>
							{cartKits?.map((cartKit) => {
								const correspondingSize = cartKit?.size;

								const correspondingKit = kits.find(
									(kit) =>
										kit[SewingKitItemParser.ID] ===
										cartKit?.itemId
								);

								return (
									<div
										key={
											cartKit.itemId +
											cartKit.size +
											cartKit.color
										}
									>
										{correspondingSize &&
											correspondingKit && (
												<CheckoutItem
													kit={{
														selectedKit:
															correspondingKit,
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
