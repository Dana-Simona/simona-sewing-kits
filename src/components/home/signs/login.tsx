'use client';
import { signIn } from 'next-auth/react';
import { useEffect, useState } from 'react';

import { useQueryClient } from '@tanstack/react-query';
import { Button } from '@/commons/button/button';
import SignInPopup from '@/components/home/signs/logPopUp';
import { TableNames } from '@/models/interfaces/dbInterfaces/tableNames';
import { User, UsersParser } from '@/models/interfaces/dbInterfaces/user';
import useManualGetData from '@/models/utils/db/useManualGetData'; // New hook

const LOGIN = 'Login';
const LOGIN_ADMIN = 'Login as admin';

interface LoginInformation {
	name: string;
	email: string;
}

const Login: React.FC = () => {
	const [showPopup, setShowPopup] = useState<boolean>(false);
	const { getData: getUser } = useManualGetData<User>(TableNames.USERS);

	const onAdminLogin = () => {
		signIn('credentials', {
			redirect: false,
			name: 'Admin',
			email: 'Admin@Admin.com',
			password: 'Admin',
		});
		const adminUser: User = {
			email: 'Admin@Admin.com',
			favorites: [],
			id: 'Admin',
			name: 'Admin',
			owned_items: [],
			owned_tools: [],
		};
		localStorage.setItem('User', JSON.stringify(adminUser));
	};

	const onLogin = async (data: LoginInformation) => {
		const users = await getUser({
			where: {
				name: data.name,
				email: data.email,
			},
		});

		if (users.length === 0) {
			console.log('USER NOT FOUND');
		} else {
			console.log('USER FOUND');
			setShowPopup(false);
			signIn('credentials', {
				redirect: false,
				name: users[0]?.[UsersParser.NAME] ?? '',
				email: users[0]?.[UsersParser.EMAIL] ?? '',
			});

			const completeUserData: User = {
				[UsersParser.ID]: users[0]?.[UsersParser.ID] ?? '',
				[UsersParser.NAME]: users[0]?.[UsersParser.NAME] ?? '',
				[UsersParser.EMAIL]: users[0]?.[UsersParser.EMAIL] ?? '',
				[UsersParser.FAVORITES]:
					users[0]?.[UsersParser.FAVORITES] ?? [],
				[UsersParser.OWNED_ITEMS]:
					users[0]?.[UsersParser.OWNED_ITEMS] ?? [],
				[UsersParser.OWNED_TOOLS]:
					users[0]?.[UsersParser.OWNED_TOOLS] ?? [],
			};
			localStorage.setItem('User', JSON.stringify(completeUserData));
		}
	};

	return (
		<div className='flex gap-3'>
			<Button onClick={() => setShowPopup(true)}>{LOGIN}</Button>
			<Button onClick={onAdminLogin}>{LOGIN_ADMIN}</Button>
			{showPopup && (
				<SignInPopup
					onClose={() => setShowPopup(false)}
					onSubmit={onLogin}
				/>
			)}
		</div>
	);
};

export default Login;
