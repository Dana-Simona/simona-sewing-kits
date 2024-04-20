'use client';
import { LAPTOP_WIDTH, ScreenLessThanLaptop, ScreenLessThanPhone, ScreenLessThanTablet } from '@/models/utils/mediaQuery';
import LandingPageActions from './actions/landingPageActions';
import SignUpButton from './signUp/signUpButton';
import LandingPageTitle from './title/landingPageTitle';
import LandingPageActionsPhone from './actions/landingPageActionsPhone';

const LandingPage: React.FC = () => {
    const isPhone = ScreenLessThanPhone();
    const isLaptop = typeof window !== 'undefined' ? window.innerWidth < LAPTOP_WIDTH - 300 : false;

    return (
        <div className='w-[100vw] h-[100vh] bg-gradient-to-b from-[#FBE6DA] to-[#F9F3EE]'>
            <img
                src='/placeholders/landingPageCharacter.png'
                className='h-full fixed right-[4vw] z-0 bottom-0 object-cover '
            />
            <div className='flex items-center z-10 relative'>
                <LandingPageTitle />
                {!isLaptop && <SignUpButton />}
            </div>
            {isLaptop && <SignUpButton />}
            {isPhone ? <LandingPageActionsPhone /> : <LandingPageActions />}
        </div>
    );
};

export default LandingPage;
