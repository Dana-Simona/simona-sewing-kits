'use client';

import useFetchData from '@/models/utils/getData';
import { SewingKitItem } from '@/models/interfaces/sewingKitItem';
import FavorableItem from '@/commons/Items/favoritableItem';
import { useSession } from 'next-auth/react';

const SewingKitsItems: React.FC = () => {
	const { data: session } = useSession();
	const userName = session?.user?.name ?? 'error'; //TODO: change to userId
	const { data: bundles } = useFetchData<SewingKitItem[]>('sewingKitItems');
	const { data: currentUser } = useFetchData<SewingKitItem[]>('users', userName);

	return (
		<div className='flex gap-16 px-36 w-full flex-wrap items-center justify-center'>
			{bundles?.map((bundle) => (
				<FavorableItem item={bundle} isFavorite key={bundle.id} />
			))}
		</div>
	);
};

export default SewingKitsItems;
