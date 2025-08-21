'use client';
import CheckoutItem from '@/commons/checkoutItem/checkoutItem';

import useCartItems from './useCartItems';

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
							<div>totalPrice: {totalPrice}</div>
						</div>
					) : (
						<span>Cart is empty</span>
					)}
				</>
			)}
		</div>
	);
};

export default CartItems;
