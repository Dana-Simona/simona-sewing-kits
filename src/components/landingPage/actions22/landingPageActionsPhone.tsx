import Link from 'next/link';

const GO_TO_STORE = 'Go to store';

const LandingPageActionsPhone: React.FC = () => {
    return (
        <div className='w-full relative flex justify-center h-[70%] items-end'>
            <Link
                href='/'
                className='overflow-hidden w-[70vw] h-[15rem] rounded-[70px] border-white border-2 shadow-2xl shadow-white mb-10'
            >
                <img
                    src='/placeholders/outfitPic2.jpg'
                    className='brightness-50 object-cover'
                />
                <span className='text-white absolute bottom-0 left-0 w-full h-[15rem] items-center flex justify-center font-secondary text-4xl mb-10'>{GO_TO_STORE}</span>
            </Link>
        </div>
    );
};

export default LandingPageActionsPhone;
