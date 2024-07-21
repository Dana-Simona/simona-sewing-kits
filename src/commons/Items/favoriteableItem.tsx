'use client';
import { motion } from 'framer-motion';

import Link from 'next/link';
import { SewingKitItem } from '@/models/interfaces/sewingKitItem';
import FavoritableItemCard from './favoritableItemCard';

interface Props {
	item: SewingKitItem;
	isFavorite: boolean;
	className?: string;
}

const FavorableItem: React.FC<Props> = ({ item, isFavorite, className }) => {
	return (
		<>
			<FavoritableItemCard imgSrc={item.src}></FavoritableItemCard>
			<motion.div
				className={`rounded-3xl w-96 h-[35rem] cursor-pointer overflow-hidden relative min-w-64 min-h-80 ${className}`}
				whileHover={{ boxShadow: '-1px 1px 20px 7px #97828261' }}
			>
				<Link href={item.src}>
					<img src={item.src} className='w-full h-full object-cover z-10 absolute top-0' />
				</Link>
				<motion.div
					whileHover={{ opacity: 0.6 }}
					initial={{ opacity: 0 }}
					className='w-full h-full bg-black z-20 absolute top-0'
				></motion.div>
			</motion.div>
		</>
	);
};

export default FavorableItem;
