import VideoStep from './videoStepBackground/videoStep';
import VideoStepText from './videoStepBackground/videoStepText/videoStepText';

const LandingPage: React.FC = () => {
    return (
        <div className='w-[100vw] h-[100vh] flex justify-center items-center p-5'>
            <div className='w-[calc(100%-5.5rem-40px)] h-[calc(100%-40px)] bg-[#2F2E2D] rounded-[52px] flex items-center justify-center absolute left-0 ml-[5.5rem] p-7'>
                <div className='w-full h-full bg-white rounded-3xl'>
                    <VideoStep />
                </div>
            </div>
            <VideoStepText />
        </div>
    );
};

export default LandingPage;
