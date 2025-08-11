'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { URL_home } from '@/models/utils/urlPaths';

import { Button } from '../button/button';
import { useEffect, useState } from 'react';
import { emitter } from '@/models/utils/eventEmitter/emitter';
import { EventEmitter } from '@/models/utils/eventEmitter/eventEmitter';

const addToCart = 'Add To Cart';

interface priceEmitter {
	price: number;
}

const BundleViewFooterActions: React.FC = () => {
	const pathName = usePathname();

	const [bundlePrice, setBundlePrice] = useState<priceEmitter>({ price: 0 });

	useEffect(() => {
		const getPrice = (price: priceEmitter) => {
			setBundlePrice(price);
		};

		emitter.on('price', getPrice);

		return () => {
			emitter.off('price', getPrice);
		};
	}, []);

	return (
		<div className='flex justify-evenly w-full items-center'>
			<Link
				href={URL_home}
				className={`${
					pathName === URL_home && 'bg-slate-300'
				} rounded-full`}
			>
				<span>{bundlePrice.price}$</span>
			</Link>
			<Button
			// TODO: on click animate V then go back to "add to cart" button.
			>
				{addToCart}
			</Button>
		</div>
	);
};

export default BundleViewFooterActions;
