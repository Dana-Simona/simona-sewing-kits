'use client';
import { useEffect } from 'react';
import { ShoppingCartIcon } from 'lucide-react';
import { motion, useAnimate } from 'framer-motion';

interface Props {
	isAdded: boolean;
}

const CartButtonAnimation: React.FC<Props> = ({ isAdded }) => {
	const [scope, animate] = useAnimate();

	const playCartAnimation = async () => {
		await animate(
			'.itemAnimation',
			{
				scale: 0,
				y: 0,
				x: 10,
				rotate: 0,
				opacity: 1,
			},
			{
				duration: 0,
			},
		);
		await animate(
			'.cartAnimation',
			{
				rotate: [0, -15, 15],
			},
			{
				duration: 0.4,
			},
		);
		await animate(
			'.cartAnimation',
			{
				rotate: [10, -10, 0, 0, 0],
				scale: [1, 1.1, 0.7, 0.7, 1.2],
			},
			{
				duration: 0.6,
			},
		);
		await animate(
			'.itemAnimation',
			{
				scale: [0, 1, 3],
				y: [0, -20, -21, 10],
				rotate: [0, 360],
			},
			{
				duration: 0.6,
			},
		);
		await animate(
			'.cartAnimation',
			{
				rotate: 0,
				scale: 1,
				fill: '#efdbbf',
				y: [2,2, 0],
			},
			{
				duration: 0.1,
			},
		);
		await animate(
			'.itemAnimation',
			{
				opacity: 0,
			},
			{
				duration: 0.1,
			},
		);
	};

	useEffect(() => {
		playCartAnimation();
	}, [isAdded]);

	return (
		<motion.div
			key='action-button-cart-icon relative'
			ref={scope}
			exit={{ scale: 0 }}
			initial={{ scale: 0 }}
			animate={{ scale: 1 }}
			className='absolute flex'
		>
			<ShoppingCartIcon className='cartAnimation' />
			<div className='itemAnimation size-1 bg-text-color absolute rounded-[1px]' />
		</motion.div>
	);
};

export default CartButtonAnimation;
