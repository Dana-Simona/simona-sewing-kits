'use client';
import { xor } from 'lodash';
import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';

import useGetData from '@/models/utils/db/useGetData';
import useUpdateData from '@/models/utils/db/useUpdateData';
import { TableNames } from '@/models/interfaces/dbInterfaces/tableNames';
import { User, UsersParser } from '@/models/interfaces/dbInterfaces/user';

interface UseLikeButtonProps<T> {
	product: T;
	productIdKey: keyof T;
}

const useLikeButton = <T>({ product, productIdKey }: UseLikeButtonProps<T>) => {
	const { status } = useSession();

	const getLocalStorageUser = (): User | null => {
		if (typeof window === 'undefined') return null;
		try {
			const userData = localStorage.getItem('User');
			return userData ? JSON.parse(userData) : null;
		} catch {
			return null;
		}
	};

	const localStorageUser = getLocalStorageUser();
	const userId = localStorageUser?.[UsersParser.ID] ?? 'Guest';

	const { data: user } = useGetData<User>(TableNames.USERS, {
		where: { [UsersParser.ID]: userId },
	});
	const { updateData: updateUser } = useUpdateData(TableNames.USERS);

	const [isLiked, setIsLiked] = useState<boolean>(false);

	const getProductId = (): string => {
		const idValue = product?.[productIdKey];
		if (typeof idValue === 'string') return idValue;
		if (typeof idValue === 'number') return idValue.toString();
		return '';
	};

	useEffect(() => {
		const findIfProductIsFavorite = async () => {
			const currentUser = getLocalStorageUser();
			const productId = getProductId();

			if (!productId) {
				setIsLiked(false);
				return;
			}

			if (status === 'unauthenticated') {
				const loadLocalStorageFavorites =
					currentUser?.[UsersParser.FAVORITES] ?? [];
				const isFavorite = loadLocalStorageFavorites.some(
					(favId: string) => favId === productId
				);
				setIsLiked(isFavorite);
			} else if (status === 'authenticated') {
				const isFavorite =
					user?.length > 0 &&
					user[0]?.[UsersParser.FAVORITES]?.some(
						(favId: string) => favId === productId
					);
				setIsLiked(!!isFavorite);
			}
		};

		findIfProductIsFavorite();
	}, [product, status, user]);

	const updateLocalStorage = (updatedFavoriteList: string[]) => {
		const currentUser = getLocalStorageUser();
		if (!currentUser) return;

		const updatedUser: User = {
			...currentUser,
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
		const productId = getProductId();
		if (!productId) return;

		const currentUser = getLocalStorageUser();
		if (!currentUser) return;

		setIsLiked((prev) => !prev);

		const userCurrentFavorites: string[] =
			currentUser[UsersParser.FAVORITES] ?? [];
		const updatedFavoriteList = xor(userCurrentFavorites, [productId]);

		updateLocalStorage(updatedFavoriteList);
		updateDB(currentUser[UsersParser.ID], updatedFavoriteList);
	};

	return {
		isLiked,
		handleLike,
	};
};

export default useLikeButton;
