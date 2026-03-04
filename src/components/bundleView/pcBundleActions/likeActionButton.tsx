'use client';

import { Heart } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

import { Button } from '@/components/ui/button';
import ConfettiBurst from '@/commons/confetti/confettiBurst';
import useLikeButton from '@/components/browse/items/useLikeButton';
import {
	SewingKitItem,
	SewingKitItemParser,
} from '@/models/interfaces/dbInterfaces/sewingKitItem';
import ButtonShine from '@/commons/animations/buttonShine';

const addToFavorites = 'Add to favorites';

interface Props {
	selectedKit: SewingKitItem;
}

const LikeActionButton: React.FC<Props> = ({ selectedKit }) => {
	const { isLiked, handleLike } = useLikeButton({
		product: selectedKit,
		productIdKey: SewingKitItemParser.ID,
	});

	const MotionHeart = motion(Heart);

	return (
		// <Button
		// 	className='w-full pc:h-full pc:text-2xl hover:scale-105 transition-transform origin-top-right'
		// 	onClick={handleLike}
		// >
			<ButtonShine
			className='w-full pc:h-full pc:text-2xl hover:scale-105 transition-transform origin-top-right'
			onClick={handleLike}
		>
			<div className='relative flex justify-center items-center'>
				<AnimatePresence>
					{isLiked ? (
						<motion.div
							key='action-button-like-heart'
							exit={{ scale: 0 }}
							initial={{ scale: 0 }}
							animate={{ scale: 1 }}
							className='absolute flex'
						>
							<ConfettiBurst>
								<MotionHeart
									animate={{
										fill: ['#efdbbf', '#efdbbf00'],
									}}
									transition={{ duration: 1 }}
								/>
							</ConfettiBurst>
						</motion.div>
					) : (
						<motion.span
							key='action-button-like-text'
							exit={{ scale: 0 }}
							initial={{ scale: 0 }}
							animate={{ scale: 1 }}
							className='absolute'
						>
							{addToFavorites}
						</motion.span>
					)}
				</AnimatePresence>
			</div>
		</ButtonShine>
	);
};

export default LikeActionButton;
