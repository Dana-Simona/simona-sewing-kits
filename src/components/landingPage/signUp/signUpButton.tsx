import { useSession, signIn, signOut } from 'next-auth/react';

const WELCOME_BACK = 'Welcome back';
const SIGN_UP = 'Sign up';
const LOGIN = 'Login';

const SignUpButton: React.FC = () => {
    const { data: session } = useSession();

    const userName = session?.user?.name;
    const isUserLogged = !!session;

    return (
        <>
            {isUserLogged ? (
                <div className='flex flex-col gap-5 relative laptop:gap-2 laptop:items-end phone:mr-20 laptop:mr-10'>
                    <span className='text-4xl phone:text-3xl'>{WELCOME_BACK}</span>
                    <button
                        onClick={() => signOut()}
                        className='bg-titleGreen text-center text-4xl py-2 w-64 rounded-full phone:text-2xl phone:py-1 phone:w-48'>
                        {userName?.toUpperCase()}
                    </button>
                </div>
            ) : (
                <div className='flex flex-col gap-3'>
                    <button
                        onClick={() => signIn()}
                        className='bg-primaryPink text-center text-4xl py-2 w-64 rounded-full phone:text-2xl phone:py-1 phone:w-48'>
                        {SIGN_UP}
                    </button>
                    <button
                        onClick={() => signOut()}
                        className='bg-primaryPink text-center text-4xl py-2 w-64 rounded-full phone:text-2xl phone:py-1 phone:w-48'>
                        {LOGIN}
                    </button>
                </div>
            )}
        </>
    )
};

export default SignUpButton;
