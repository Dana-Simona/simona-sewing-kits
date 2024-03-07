import VideoStepBackgroundLeft from './videoStepBackgrond/videoStepBackgrondLeft';
import VideoStepBackgroundRight from './videoStepBackgrond/videoStepBackgrondRight';
import VideoStepBackground from './videoStepBackground';

const placeholderText =
    'Thread the twin needle: thread one thread through the machine as you normally would, pull in through the left needle thread the second thread from a bobbin as you normally would, but don’t pull in thorough the top hook of the needles, pull through the right needle';

const LandingPage: React.FC = () => {
    return (
        <div className='w-[100vw] h-[100vh] flex justify-center items-center'>
            <div className='flex h-[100vh] overflow-hidden'>
                <VideoStepBackgroundLeft />
                <VideoStepBackgroundRight />
            </div>
            {/* <div className='bg-slate-700 absolute w-[20vw] h-[20vh] left-10 '></div> */}
        </div>
    );
};

export default LandingPage;
