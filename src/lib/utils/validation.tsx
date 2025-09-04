'use client';

import { ReactNode, useEffect, useState } from 'react';
import { signOut, useSession } from 'next-auth/react';

import useGetData from '@/models/utils/db/useGetData';
import { TableNames } from '@/models/interfaces/dbInterfaces/tableNames';
import { User, UsersParser } from '@/models/interfaces/dbInterfaces/user';

const ValidationWrapper = ({ children }: { children: ReactNode }) => {
	const { data: sessionData, status } = useSession();
	const [localStorageUser, setLocalStorageUser] = useState<User | null>(null);

	const { data: users } = useGetData<User>(TableNames.USERS, {
		where: localStorageUser
			? { [UsersParser.ID]: localStorageUser[UsersParser.ID] }
			: undefined,
		enabled: !!localStorageUser,
	});

	useEffect(() => {
		const userStr = localStorage.getItem('User');
		if (userStr) {
			try {
				setLocalStorageUser(JSON.parse(userStr));
			} catch (error) {
				console.error('Error parsing localStorage User:', error);
				setLocalStorageUser(null);
			}
		}
	}, []);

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
					localStorageUser?.[UsersParser.NAME] ===
					sessionData.user?.name;
				const userComparisonEmail =
					localStorageUser?.[UsersParser.EMAIL] ===
					sessionData.user?.email;
				if (
					!userComparisonName ||
					!userComparisonEmail ||
					(users && users.length === 0)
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
	}, [status, localStorageUser, sessionData, users]);

	return <>{children}</>;
};

export default ValidationWrapper;
