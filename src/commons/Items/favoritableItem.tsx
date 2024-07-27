'use client';
import Link from 'next/link';
import { motion, useAnimation, Variants } from 'framer-motion';

import FavoritableItemCard from './favoritableItemCard';
import { SewingKitItem } from '@/models/interfaces/sewingKitItem';
import {
	FavoritableAnimation_hover,
	FavoritableAnimation_leaveHover,
	favoritableCardBase,
} from '@/models/paths/favoritableCard';
import FullHeartIcon from '@/assets/icons/favoriteHeart/fullHeartIcon';
import HeartIcon from '@/assets/icons/favoriteHeart/heartIcon';
import { useState } from 'react';
import { SvgMorphType } from '@/models/interfaces/svgMorphInfo';

interface Props {
	item: SewingKitItem;
	isFavorite: boolean;
	className?: string;
}

const variants: Variants = {
	initial: {
		scale: 1,
	},
	favorClick: {
		scale: [1.2, 1],
		rotate: [360, 0],
		transition: {
			type: 'spring',
		},
	},
};

const FavoritableItem: React.FC<Props> = ({ item, className }) => {
	const [currentAnimationPath, setCurrentAnimationPath] = useState<SvgMorphType>(favoritableCardBase);
	const controls = useAnimation();

	const [isFavorite, setISFavorite] = useState<boolean>(false);

	const handleLikeClick = () => {
		// setCurrentAnimationPath(FavoritableAnimation_like);
		setISFavorite((prev) => !prev);
		controls.start(variants.favorClick);
	};

	return (
		<>
			<motion.div className={`rounded-4xl w-fit h-fit cursor-pointer overflow-hidden relative ${className}`}>
				<div
					className='absolute w-16 h-16 z-10 hover:scale-122 transition-transform ease-out'
					onMouseEnter={() => setCurrentAnimationPath(FavoritableAnimation_hover)}
					onMouseLeave={() => setCurrentAnimationPath(FavoritableAnimation_leaveHover)}
					onClick={handleLikeClick}
				>
					<div className='absolute w-10 h-10 bg-zinc-300 top-3 left-2 rounded-full blur-sm z-0' />
					<motion.div
						className='rounded-full bg-white w-10 h-10 absolute flex items-center justify-center top-2 left-2 z-10'
						variants={variants}
						initial='initial'
						animate={controls}
					>
						{isFavorite ? <FullHeartIcon /> : <HeartIcon />}
					</motion.div>
				</div>
				<Link href={item.src}>
					<FavoritableItemCard
						paths={currentAnimationPath}
						imgSrc={item.src}
						className='hover:brightness-[0.35] transition-all'
					/>
				</Link>
			</motion.div>
		</>
	);
};

export default FavoritableItem;
