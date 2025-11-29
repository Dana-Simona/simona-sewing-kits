'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

import { cn } from '@/lib/utils';
import { emitter } from '@/models/utils/eventEmitter/emitter';
import {
	URL_cart,
	URL_exploreOutfits,
	URL_favorite_kits,
	URL_favorite_outfits,
	URL_home,
} from '@/models/utils/urlPaths';

import {
	HeartIcon,
	HouseIcon,
	ShirtIcon,
	ShoppingCartIcon,
} from 'lucide-react';
import { motion } from 'framer-motion';

const MainFooterActions: React.FC = () => {
	const pathName = usePathname();

	const [price, setPrice] = useState<number>(0);

	useEffect(() => {
		const getFooterCartData = (cartPrice: number) => {
			setPrice(cartPrice);
		};

		emitter.on('footerCartData', getFooterCartData);

		return () => {
			emitter.off('footerCartData', getFooterCartData);
		};
	}, []);

	interface Action {
		url: string;
		icon: React.ReactElement;
		activateUrls?: string[];
	}

	const actions: Action[] = [
		{ url: URL_home, icon: <HouseIcon /> },
		{ url: URL_exploreOutfits, icon: <ShirtIcon /> },
		{
			url: URL_favorite_kits,
			icon: <HeartIcon />,
			activateUrls: [URL_favorite_kits, URL_favorite_outfits],
		},
		{
			url: URL_cart,
			icon: (
				<div className='flex flex-col items-center'>
					<ShoppingCartIcon />
					<span className={cn(pathName !== URL_cart && 'hidden')}>
						${pathName === URL_cart && price}
					</span>
				</div>
			),
		},
	];

	return (
		<div className='flex justify-evenly w-full items-center text-text-color h-full '>
			{actions.map((action) => (
				<motion.div
					key={action.url}
					initial={false}
					className='h-full flex justify-center items-center relative'
				>
					{pathName ===
						(action.activateUrls?.find((url) => url === pathName) ||
							action.url) && (
						<motion.div
							layoutId='selectedAction'
							className='absolute -top-10 flex'
						>
							<div className='border-background-main border-20 border-t-transparent border-l-transparent' />
							<div className='bg-background-main size-10' />
							<div className='border-background-main border-20 border-t-transparent border-r-transparent' />
						</motion.div>
					)}
					<Link href={action.url}>
						<motion.div
							className={cn(
								pathName ===
									(action.activateUrls?.find(
										(url) => url === pathName
									) || action.url) && '-translate-y-10',
								'drop-shadow-glow '
							)}
							layoutId={action.url}
						>
							{action.icon}
						</motion.div>
					</Link>
				</motion.div>
			))}
		</div>
	);
};

export default MainFooterActions;
