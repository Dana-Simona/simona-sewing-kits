'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { URL_home } from '@/models/utils/urlPaths';

import { Button } from '../button/button';

const addToCart = 'Add To Cart';

const BundleViewFooterActions: React.FC = () => {
	const pathName = usePathname();

	return (
		<div className='flex justify-evenly w-full'>
			<Link
				href={URL_home}
				className={`${
					pathName === URL_home && 'bg-slate-300'
				} rounded-full`}
			>
				Price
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
