import LandingPageActions from './actions/landingPageActions';
import SignUpButton from './signUp/signUpButton';
import LandingPageTitle from './title/landingPageTitle';

const LandingPage: React.FC = () => {
    return (
        <div className='w-full h-full md:bg-pink-300 lg:bg-lime-200 sm:bg-purple-400 xl:bg-blue-400 2xl:bg-orange-400'>
            {/* bg-gradient-to-b from-[#FBE6DA] to-[#F9F3EE] */}
            <img
                src='/placeholders/landingPageCharacter.png'
                className='w-[45%] fixed right-[4vw] z-0 bottom-0'
            />
            <div className='flex items-center z-10 relative'>
                <LandingPageTitle />
                <SignUpButton />
            </div>
            <LandingPageActions />
            {/* <img
                src='/figmaRefs/landingPage.png'
                className='fixed top-0 left-0 w-full h-full opacity-15'
            /> */}
        </div>
    );
};

export default LandingPage;
