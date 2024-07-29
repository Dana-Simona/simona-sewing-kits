'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';

import { User } from '@/models/interfaces/user';
import useFetchData from '@/models/utils/getData';
import FavorableItem from '@/commons/Items/favoritableItem';
import { SewingKitItem } from '@/models/interfaces/sewingKitItem';
import useUpdateData from '@/models/utils/updateData';

const SewingKitsItems: React.FC = () => {
	const { data: session } = useSession();
	const userName = session?.user?.name ?? 'error'; //TODO: change to userId

	const { data: currentUser } = useFetchData<User[]>('users', userName);
	const { data: sewingKitItems } = useFetchData<SewingKitItem[]>('sewingKitItems');

	const { data: updatedItem, updateData } = useUpdateData<User>('users');

	const [userFavorites, setUserFavorites] = useState<string[]>([]);

	const handleLikeToggle = (itemId: string) => {
		setUserFavorites((prev) => {
			const updatedFavorites = prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId];

			updateData(userName, { ...updatedItem, favorites: updatedFavorites });

			return updatedFavorites
		});
	};

	useEffect(() => {
		if (!!currentUser?.length) {
			setUserFavorites(currentUser?.[0]?.favorites);
		}
	}, [currentUser, userName]);

	return (
		<div className='flex gap-16 px-36 w-full flex-wrap items-center justify-center'>
			{sewingKitItems?.map((kitItem) => (
				<FavorableItem
					item={kitItem}
					isFavorite={!!userFavorites?.some((favor) => favor === kitItem.id)}
					handleLikeToggle={handleLikeToggle}
					key={kitItem.id}
				/>
			))}
		</div>
	);
};

export default SewingKitsItems;
