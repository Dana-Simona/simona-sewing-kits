'use client';
import Link from 'next/link';
import { useState } from 'react';
import { motion, useAnimation, Variants } from 'framer-motion';

import { SvgMorphType } from '@/models/interfaces/svgMorphInfo';
import { SewingKitItem } from '@/models/interfaces/sewingKitItem';
import { favoritableCardBase } from '@/models/paths/favoritableCard';

import FavoritableItemCard from './favoritableItemCard';
import HeartButton from './heartButton';

interface Props {
	item: SewingKitItem;
	isFavorite: boolean;
	className?: string;
	handleLikeToggle: (itemId: string) => void;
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

const FavoritableItem: React.FC<Props> = ({ item, isFavorite, handleLikeToggle, className }) => {
	const controls = useAnimation();
	const [currentAnimationPath, setCurrentAnimationPath] = useState<SvgMorphType>(favoritableCardBase);

	const handleLikeClick = () => {
		handleLikeToggle(item.id);
		controls.start(variants.favorClick);
	};

	return (
		<div
			className='flex w-full items-center justify-center transition-transform
		'
		>
			{/* laptop:scale-1
			1020:scale-[0.7]
			phone:scale-[0.5] */}
			{/* <div className='bg-black aspect-[10/13] w-[47vw] rounded-md flex justify-center items-center'>
			</div> */}
			<motion.div
				className={`rounded-4xl aspect-[10/13] w-[47vw] cursor-pointer overflow-hidden relative ${className}`}
			>
				<HeartButton
					handleLikeToggle={handleLikeClick}
					isFavorite={isFavorite}
					setCurrentAnimationPath={setCurrentAnimationPath}
					controls={controls}
				/>
				<Link href={item.src}>
					<FavoritableItemCard
						paths={currentAnimationPath}
						imgSrc={item.src}
						className='hover:brightness-[0.35] transition-all'
					/>
				</Link>
			</motion.div>
		</div>
	);
};

export default FavoritableItem;
