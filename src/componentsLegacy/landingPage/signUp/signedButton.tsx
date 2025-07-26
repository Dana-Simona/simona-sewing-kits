import { signOut, useSession } from 'next-auth/react';

const WELCOME = 'Welcome back';

const SignedButton: React.FC = () => {
	const { data: session } = useSession();
	const userName = session?.user?.name;

	return (
		<div className='flex flex-col items-center w-fit'>
			<span className='font-secondary text-xl'>{WELCOME}</span>
			<button
				className='w-40 rounded-full p-2 text-2xl font-main buttonHover'
				onClick={() => signOut()} //TODO: goto user settings
			>
				{userName}
			</button>
		</div>
	);
};

export default SignedButton;
