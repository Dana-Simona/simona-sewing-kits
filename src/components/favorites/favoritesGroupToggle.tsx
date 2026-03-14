'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { cn } from '@/lib/utils';
import capitalizeWord from '@/models/utils/commonFunctions/capitalizeWord';
import {
	URL_favorite_outfits,
	URL_favorite_prefix,
} from '@/models/utils/urlPaths';

import Favorites from './favorites';

enum TabGroups {
	items = 'items',
	outfits = 'outfits',
}

const FavoriteGroups: React.FC = () => {
	const pathName = usePathname();

	return (
		<div>
			<div className='bg-secondary-color rounded-full flex justify-evenly items-center gap-10 p-2'>
				{Object.values(TabGroups).map((tab) => (
					<Link
						href={URL_favorite_prefix + tab}
						className={cn(
							'w-full text-center rounded-full p-4',
							pathName === URL_favorite_prefix + tab &&
								'bg-primary-color'
						)}
						key={tab}
					>
						{capitalizeWord(tab)}
					</Link>
				))}
			</div>
			<Favorites isOutfits={pathName === URL_favorite_outfits} />
		</div>
	);
};

export default FavoriteGroups;
