'use client';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { URL_catalog } from '@/models/utils/urlPaths';
import CheckoutItem from '@/commons/checkoutItem/checkoutItem';
import { ItemParser } from '@/models/interfaces/dbInterfaces/item';

import useCartItems from './useCartItems';

const subTotal = 'Sub total';
const cartEmpty = 'Cart is empty';
const checkout = 'Checkout';
const continueShopping = 'Continue shopping';

const CartItems: React.FC = () => {
	const { cartItems: cartItems, items: items, totalPrice, isItemsLoading } =
		useCartItems();

	return (
		<div className='flex flex-col m-10'>
			{isItemsLoading ? (
				<p>loading</p>
			) : (
				<>
					{!!cartItems?.length ? (
						<div className='flex flex-col gap-10'>
							{cartItems?.map((cartItem) => {
								const correspondingSize = cartItem?.size;

								const correspondingItems = items.find(
									(item) =>
										item[ItemParser.ID] ===
										cartItem?.itemId
								);

								return (
									<div
										key={
											cartItem.itemId +
											cartItem.size +
											cartItem.color
										}
									>
										{correspondingSize &&
											correspondingItems && (
												<CheckoutItem
													item={{
														selectedItem:
															correspondingItems,
														selectedSize:
															correspondingSize,
													}}
												/>
											)}
									</div>
								);
							})}
							<div className='mb-10 flex justify-center items-start gap-5'>
								<div className='flex justify-center items-center gap-2 pt-2'>
									{subTotal}:{' '}
									<span className='text-xl'>
										${totalPrice}
									</span>
								</div>
								<div className='flex flex-col justify-center items-center gap-2'>
									<Button>{checkout}</Button>
									<Link href={URL_catalog}>
										<Button>{continueShopping}</Button>
									</Link>
								</div>
							</div>
						</div>
					) : (
						<div className='flex justify-center items-center gap-3 h-[80vh] w-full flex-col'>
							<span>{cartEmpty}</span>
							<Link href={URL_catalog}>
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
