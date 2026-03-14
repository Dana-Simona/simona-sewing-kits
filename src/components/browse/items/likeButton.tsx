'use client';
import { Heart } from 'lucide-react';
import { motion, Variants } from 'framer-motion';

import { cn } from '@/lib/utils';

import useLikeButton from './useLikeButton';
import ConfettiBurst from '@/commons/confetti/confettiBurst';

const heartVariants: Variants = {
	liked: {
		scale: 1.2,
		color: '#ffffff',
	},
	unliked: {
		scale: 1,
		color: '#000000',
	},
};

interface Props {
	product: any;
	productIdKey: string;
}

const LikeButton: React.FC<Props> = ({ product, productIdKey }) => {
	const { isLiked, handleLike } = useLikeButton({
		product,
		productIdKey,
	});

	return (
		<button
			className='bg-primary-color rounded-full h-full mt-2 flex justify-center items-center aspect-square p-3'
			onClick={handleLike}
		>
			<motion.div
				animate={isLiked ? 'liked' : 'unliked'}
				variants={heartVariants}
				transition={{
					duration: 0.3,
					scale: {
						type: 'spring',
						stiffness: 300,
					},
				}}
				className='w-full h-full flex justify-center items-center'
			>
				<ConfettiBurst trigger={isLiked}>
					<Heart
						className={cn(
							isLiked ? 'fill-white' : 'fill-[#5b0a26]'
						)}
					/>
				</ConfettiBurst>
			</motion.div>
		</button>
	);
};

export default LikeButton;
