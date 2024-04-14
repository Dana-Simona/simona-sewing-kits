const welcomeBack = 'Welcome back';

const SignUpButton: React.FC = () => {
    const isUserLogged: boolean = true; //TODO: add functionally
    const userName = 'Simona'; //TODO: get actual user name

    return (
        <>
            {isUserLogged ? (
                <div className='flex flex-col gap-5'>
                    <span className='text-4xl'>{welcomeBack}</span>
                    <span className='bg-titleGreen text-center text-4xl py-2 w-64 rounded-full'>{userName.toUpperCase()}</span>
                </div>
            ) : (
                <div>{userName}</div>
            )}
        </>
    );
};

export default SignUpButton;
