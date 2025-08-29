'use client';
import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';

import useGetData from '@/models/utils/db/useGetData';
import useUpdateData from '@/models/utils/db/useUpdateData';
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
	const { status } = useSession();
	const localStorageUser: User = JSON.parse(
		localStorage.getItem('User') || '{}'
	);
	const userId = localStorageUser
		? localStorageUser[UsersParser.ID]
		: 'Guest';

	const { data: user } = useGetData<User>(TableNames.USERS, {
		where: { [UsersParser.ID]: userId },
	});
	const { updateData: updateUser } = useUpdateData(TableNames.USERS);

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
				const isFavorite =
					user?.length > 0 &&
					user?.[0]?.[UsersParser.FAVORITES]?.some(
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
			await updateUser({
				where: { [UsersParser.ID]: userId },
				updateFields: { [UsersParser.FAVORITES]: updatedFavoriteList },
			});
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
		updateList;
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
