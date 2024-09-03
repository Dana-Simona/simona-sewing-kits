'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';

import { User } from '@/models/interfaces/user';
import useFetchData from '@/models/utils/getData';
import useUpdateData from '@/models/utils/updateData';
import { SewingKitItem } from '@/models/interfaces/sewingKitItem';
import FavoritableItem from '@/commons/Items/favoritableItem/favoritableItem';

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

			return updatedFavorites;
		});
	};

	useEffect(() => {
		if (!!currentUser?.length) {
			setUserFavorites(currentUser?.[0]?.favorites);
		}
	}, [currentUser, userName]);

	return (
		<div
			className='flex w-full items-center justify-center
		'
		>
			<div
				className='grid gap-y-2 w-full grid-cols-2 transition-[margin]
				laptop:grid-cols-3 laptop:gap-5 laptop:mx-[10vw]'
			>
				{sewingKitItems?.map((kitItem) => (
					<FavoritableItem
						item={kitItem}
						isFavorite={!!userFavorites?.some((favor) => favor === kitItem.id)}
						handleLikeToggle={handleLikeToggle}
						key={kitItem.id}
					/>
				))}
			</div>
		</div>
	);
};

export default SewingKitsItems;
