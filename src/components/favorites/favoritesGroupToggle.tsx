'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { cn } from '@/lib/utils';
import { URL_favorite_prefix } from '@/models/utils/urlPaths';
import capitalizeWord from '@/models/utils/commonFunctions/capitalizeWord';

enum TabGroups {
	kits = 'kits',
	outfits = 'outfits',
}

const FavoritesGroupToggle: React.FC = () => {
	const pathName = usePathname();

	return (
		<div className='bg-secondaryColor rounded-full flex justify-evenly items-center gap-10 p-2'>
			{Object.values(TabGroups).map((tab) => (
				<Link
					href={URL_favorite_prefix + tab}
					className={cn(
						'w-full text-center rounded-full p-4',
						pathName === URL_favorite_prefix + tab &&
							'bg-primaryColor'
					)}
					key={tab}
				>
					{capitalizeWord(tab)}
				</Link>
			))}
		</div>
	);
};

export default FavoritesGroupToggle;
