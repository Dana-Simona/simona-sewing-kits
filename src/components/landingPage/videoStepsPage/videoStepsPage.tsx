import VideoStep from './videoStepBackground/videoStep';
import VideoStepHelpButton from './videoStepHelpButton/videoStepHelpButton';
import VideoStepText from './videoStepBackground/videoStepText/videoStepText';
import VideoStepActionButtons from './videoStepActionButtons/videoStepActionButtons';
import AllVideosButton from './allVideosButton/allVideosButton';

const VideoStepsPage: React.FC = () => {
    return (
        <div className='w-[100vw] h-[100vh] flex justify-center items-center p-5'>
            <div className='w-[calc(100%-7rem-40px)] h-[calc(100%-40px)] bg-[#3d3c3a] rounded-[80px] flex items-center justify-center absolute left-0 ml-[6.5rem] p-8'>
                <div className='w-full h-full bg-white rounded-5xl'>{/* <VideoStep /> */}</div>
            </div>
            <AllVideosButton />
            <VideoStepText />
            <VideoStepHelpButton />
            <VideoStepActionButtons />
            {/* <img src='/figmaRefs/videoSteps.PNG' className='absolute w-full h-full opacity-20'/> */}
        </div>
    );
};

export default VideoStepsPage;
