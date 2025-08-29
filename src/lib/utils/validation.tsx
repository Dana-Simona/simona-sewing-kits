'use client';

import { ReactNode, useEffect } from 'react';
import { signOut, useSession } from 'next-auth/react';

import useGetData from '@/models/utils/db/useGetData';
import { TableNames } from '@/models/interfaces/tableNames';
import { User, UsersParser } from '@/models/interfaces/user';

// stop users from changing local storage manually
const ValidationWrapper = ({ children }: { children: ReactNode }) => {
	const localStorageUser: User = JSON.parse(
		localStorage.getItem('User') || '{}'
	);

	const { data, status } = useSession();
	const { data: users } = useGetData<User>(TableNames.USERS, {
		where: { [UsersParser.ID]: localStorageUser[UsersParser.ID] },
	});

	useEffect(() => {
		const handleStorageChange = async () => {
			const GuestUser: User = {
				id: 'Guest',
				name: 'Guest',
				email: '',
				favorites: [],
				owned_items: [],
				owned_tools: [],
			};

			if (status === 'authenticated') {
				const userComparisonName =
					localStorageUser?.[UsersParser.NAME] === data.user?.name;
				const userComparisonEmail =
					localStorageUser?.[UsersParser.EMAIL] === data.user?.email;
				if (
					!userComparisonName ||
					!userComparisonEmail ||
					users.length === 0
				) {
					signOut();
					localStorage.setItem('User', JSON.stringify(GuestUser));
				}
			} else if (status === 'unauthenticated') {
				localStorage.setItem('User', JSON.stringify(GuestUser));
			}
		};

		window.addEventListener('storage', handleStorageChange);

		return () => {
			window.removeEventListener('storage', handleStorageChange);
		};
	}, [status]);

	return <>{children}</>;
};

export default ValidationWrapper;
