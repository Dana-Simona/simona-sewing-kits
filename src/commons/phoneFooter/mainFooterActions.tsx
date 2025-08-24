'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

import { cn } from '@/lib/utils';
import { emitter } from '@/models/utils/eventEmitter/emitter';
import { AddToCartProps } from '@/components/bundleView/pcBundleActions/pcBundleActions';
import {
	URL_cart,
	URL_exploreOutfits,
	URL_favorites,
	URL_home,
} from '@/models/utils/urlPaths';

const MainFooterActions: React.FC = () => {
	const pathName = usePathname();

	const [cartPrice, setCartPrice] = useState<number>(0);

	useEffect(() => {
		const getFooterCartData = (cartPrice: number) => {
			setCartPrice(cartPrice);
		};

		emitter.on('footerCartData', getFooterCartData);

		return () => {
			emitter.off('footerCartData', getFooterCartData);
		};
	}, []);

	return (
		<div className='flex justify-evenly w-full items-center'>
			<Link
				href={URL_home}
				className={cn(
					pathName === URL_home && 'bg-slate-300',
					'rounded-full'
				)}
			>
				home
			</Link>
			<Link
				href={URL_exploreOutfits}
				className={cn(
					pathName === URL_exploreOutfits && 'bg-slate-300',
					'rounded-full'
				)}
			>
				outfits
			</Link>
			<Link
				href={URL_favorites}
				className={cn(
					pathName === URL_favorites && 'bg-slate-300',
					'rounded-full'
				)}
			>
				favorites
			</Link>
			<Link
				href={URL_cart}
				className={cn(
					pathName === URL_cart && 'bg-slate-300',
					'rounded-full, flex flex-col justify-center items-center'
				)}
			>
				<span>cart</span>
				<span className={cn(pathName !== URL_cart && 'hidden')}>
					${pathName === URL_cart && cartPrice}
				</span>
			</Link>
		</div>
	);
};

export default MainFooterActions;
