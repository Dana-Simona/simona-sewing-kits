'use client';
import { v4 as uuidv4 } from 'uuid';
import { useEffect, useState } from 'react';
import { useSession, signIn } from 'next-auth/react';

import { Button } from '@/commons/button/button';
import useCreateData from '@/models/utils/db/useCreateData';
import { TableNames } from '@/models/interfaces/dbInterfaces/tableNames';
import { User, UsersParser } from '@/models/interfaces/dbInterfaces/user';

import SignInPopup from './logPopUp';

const SIGN_UP = 'Sign up';

interface SignUpInformation {
	name: string;
	email: string;
}

const placeholderInitInfo = { name: 'error', email: 'error' };

const SignUp: React.FC = () => {
	const session = useSession();
	const [showPopup, setShowPopup] = useState<boolean>(false);
	const [currentUserAttempt, setCurrentUserAttempt] =
		useState<SignUpInformation>(placeholderInitInfo);

	const { createData } = useCreateData(TableNames.USERS);

	useEffect(() => {
		const localData: User | undefined = JSON.parse(
			localStorage.getItem('User') || '{}'
		);
		const isGuest = localData?.[UsersParser.ID] === 'Guest';
		const guestFavorites = isGuest && localData[UsersParser.FAVORITES];
		if (currentUserAttempt.email !== placeholderInitInfo.email) {
			const newUserId = uuidv4();
			const newUserData: User = {
				[UsersParser.ID]: newUserId,
				[UsersParser.NAME]: currentUserAttempt.name ?? '',
				[UsersParser.EMAIL]: currentUserAttempt.email ?? '',
				[UsersParser.FAVORITES]: guestFavorites || [],
				[UsersParser.OWNED_ITEMS]: [],
				[UsersParser.OWNED_TOOLS]: [],
			};
			createData(newUserData);
			signIn('credentials', {
				redirect: false,
				name: newUserData[UsersParser.NAME],
				email: newUserData[UsersParser.EMAIL],
			});
			localStorage.setItem('User', JSON.stringify(newUserData));
		}
	}, [currentUserAttempt]);

	const onSignUp = (data: SignUpInformation) => {
		setCurrentUserAttempt(data);
		setShowPopup(false);
	};

	return (
		<div>
			<Button onClick={() => setShowPopup(true)}>{SIGN_UP}</Button>
			{showPopup && (
				<SignInPopup
					onClose={() => setShowPopup(false)}
					onSubmit={onSignUp}
				/>
			)}
			{session.data?.user?.name ?? 'Guest'}
		</div>
	);
};

export default SignUp;
