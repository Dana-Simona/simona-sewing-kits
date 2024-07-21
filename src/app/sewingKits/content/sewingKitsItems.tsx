'use client';

import PlainItem from '@/commons/Items/plainItem';
import useFetchData from '@/models/utils/getData';
import { SewingKitItem } from '@/models/interfaces/sewingKitItem';
import FavorableItem from '@/commons/Items/favoriteableItem';

const SewingKitsItems: React.FC = () => {
	const { data: bundles } = useFetchData<SewingKitItem[]>('sewingKitItems');

	return (
		<div className='flex gap-16 px-36 w-full flex-wrap items-center justify-center'>
			{bundles?.map((bundle) => (
				// <span>fdjldk</span>
				<FavorableItem item={bundle} isFavorite />
			))}
		</div>
	);
};

export default SewingKitsItems;
