'use client';
import { useSession, signIn, signOut } from 'next-auth/react';
import SignUpButton from './signUpButton';
import SignedButton from './signedButton';

const SIGN_UP = 'Sign up';
const LOGIN = 'Login';

const SignUpButtons: React.FC = () => {
	const { data: session } = useSession();

	const isUserLogged = !!session;

	return (
		<div className='flex flex-col gap-3'>
			{isUserLogged ? (
				<SignedButton />
			) : (
				<>
					<SignUpButton label={SIGN_UP} onClick={() => signIn()} />
					<SignUpButton label={LOGIN} onClick={() => signIn()} />
				</>
			)}
		</div>
	);
};

export default SignUpButtons;
