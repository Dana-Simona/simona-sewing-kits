'use client'
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import {
	URL_cart,
	URL_exploreOutfits,
	URL_favorites,
	URL_home,
} from '@/models/utils/urlPaths';

const MainFooterActions: React.FC = () => {
    const pathName = usePathname();

	return (
		<div className='flex justify-evenly w-full'>
			<Link href={URL_home} className={`${pathName === URL_home && 'bg-slate-300'} rounded-full`}>home</Link>
			<Link href={URL_exploreOutfits} className={`${pathName === URL_exploreOutfits && 'bg-slate-300'} rounded-full`}>outfits</Link>
			<Link href={URL_favorites} className={`${pathName === URL_favorites && 'bg-slate-300'} rounded-full`}>favorites</Link>
			<Link href={URL_cart} className={`${pathName === URL_cart && 'bg-slate-300'} rounded-full`}>cart</Link>
		</div>
	);
};

export default MainFooterActions;
