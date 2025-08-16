'use client';
import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';

import useGetData from '@/models/utils/db/getData';
import useUpdateData from '@/models/utils/db/updateData';
import { TableNames } from '@/models/interfaces/tableNames';
import { User, UsersParser } from '@/models/interfaces/user';
import { updateList } from '@/models/utils/commonFunctions/addOrRemoveFromList';
import {
	SewingKitItem,
	SewingKitItemParser,
} from '@/models/interfaces/sewingKitItem';

interface UseLikeButtonProps {
	product: SewingKitItem;
}

const useLikeButton = ({ product }: UseLikeButtonProps) => {
	const { getData: getUser } = useGetData<User>(TableNames.USERS);
	const { updateData: updateUser } = useUpdateData(TableNames.USERS);
	const { status } = useSession();

	const [isLiked, setIsLiked] = useState<boolean>(false);

	useEffect(() => {
		const findIfKitIsFavorite = async () => {
			const localStorageUser: User = JSON.parse(
				localStorage.getItem('User') || '{}'
			);

			if (status === 'unauthenticated') {
				const loadLocalStorageFavorites =
					localStorageUser[UsersParser.FAVORITES];
				const isFavorite = loadLocalStorageFavorites.some(
					(kitId) => kitId === product?.[SewingKitItemParser.ID]
				);
				setIsLiked(isFavorite);
			} else if (status === 'authenticated') {
				const userId = localStorageUser[UsersParser.ID];
				const dbUser = await getUser({
					where: { [UsersParser.ID]: userId },
				});
				const isFavorite = dbUser?.[0]?.[UsersParser.FAVORITES]?.some(
					(kitId) => kitId === product?.[SewingKitItemParser.ID]
				);

				setIsLiked(isFavorite);
			}
		};

		findIfKitIsFavorite();
	}, [product]);

	const updateLocalStorage = (
		localStorageUser: User,
		updatedFavoriteList: string[]
	) => {
		const updatedUser: User = {
			...localStorageUser,
			[UsersParser.FAVORITES]: updatedFavoriteList,
		};
		localStorage.setItem('User', JSON.stringify(updatedUser));
	};

	const updateDB = async (userId: string, updatedFavoriteList: string[]) => {
		if (status === 'authenticated') {
			await updateUser(
				{ [UsersParser.ID]: userId },
				{
					[UsersParser.FAVORITES]: updatedFavoriteList,
				}
			);
		}
	};

	const handleLike = () => {
		setIsLiked((prev) => !prev);
		const likedKitId = product?.[SewingKitItemParser.ID] || '';
		const localStorageUser: User = JSON.parse(
			localStorage.getItem('User') || ''
		);
		const userCurrentFavorites: string[] =
			localStorageUser?.[UsersParser.FAVORITES];

		const updatedFavoriteList = updateList(
			userCurrentFavorites,
			likedKitId
		);

		updateLocalStorage(localStorageUser, updatedFavoriteList);
		updateDB(localStorageUser[UsersParser.ID], updatedFavoriteList);
	};

	return {
		isLiked,
		handleLike,
	};
};

export default useLikeButton;
