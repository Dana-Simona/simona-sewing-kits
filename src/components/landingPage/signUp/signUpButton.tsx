const WELCOME_BACK = 'Welcome back';

const SignUpButton: React.FC = () => {
    const isUserLogged: boolean = true; //TODO: add functionally
    const userName = 'Simona'; //TODO: get actual user name

    return (
        <>
            {isUserLogged ? (
                <div className='flex flex-col gap-5 relative laptop:gap-2 laptop:items-end phone:mr-20 laptop:mr-10'>
                    <span className='text-4xl phone:text-3xl'>{WELCOME_BACK}</span>
                    <span className='bg-titleGreen text-center text-4xl py-2 w-64 rounded-full phone:text-2xl phone:py-1 phone:w-48'>{userName.toUpperCase()}</span>
                </div>
            ) : (
                <div>{userName}</div>
            )}
        </>
    );
};

export default SignUpButton;
