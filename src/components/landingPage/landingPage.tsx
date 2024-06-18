'use client';
import { LAPTOP_WIDTH, ScreenLessThanPhone } from '@/models/utils/mediaQuery';
import LandingPageActions from './actions/landingPageActions';
import SignUpButton from './signUp/signUpButton';
import LandingPageTitle from './title/landingPageTitle';
import LandingPageActionsPhone from './actions/landingPageActionsPhone';
import { useEffect } from 'react';

const LandingPage: React.FC = () => {
    const isPhone = ScreenLessThanPhone();
    const isLaptop = typeof window !== 'undefined' ? window.innerWidth < LAPTOP_WIDTH - 300 : false;

    // console.log('DB_USER:', process.env.NEXT_PUBLIC_DB_USER);
    // console.log('DB_PASSWORD:', process.env.NEXT_PUBLIC_DB_PASSWORD);
    // console.log('DB_HOST:', process.env.NEXT_PUBLIC_DB_HOST);
    // console.log('DB_PORT:', process.env.NEXT_PUBLIC_DB_PORT);
    // console.log('DB_NAME:', process.env.NEXT_PUBLIC_DB_NAME);

    useEffect(() => {
        const getData = async () => {
            try {
                const response = await fetch('/api/db');
                const data = await response.json();
                console.log('data', data)
                // setCustomers(data);
            } catch (error) {
                console.error('Error fetching customer data:', error);
            }
        }
        getData();
    }, []);

    return (
        <div className='w-[100vw] h-[100vh] bg-gradient-to-b from-[#FBE6DA] to-[#F9F3EE]'>
            <img src='/placeholders/landingPageCharacter.png' className='h-full fixed right-[4vw] z-0 bottom-0 object-cover ' />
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
