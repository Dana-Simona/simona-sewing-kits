import VideoStepActionButton from './videoStepActionButton';

const VideoStepActionButtons: React.FC = () => {
    return (
        <div className='w-[4.5vw] h-[20vh] absolute bottom-0 mb-[5vh] ml-[2vw] flex flex-col justify-between items-center'>
            <VideoStepActionButton
                title='next'
                onClick={() => {}}
            />
            <VideoStepActionButton
                title='prev'
                onClick={() => {}}
            />
            <VideoStepActionButton
                title='back'
                onClick={() => {}}
            />
        </div>
    );
};

export default VideoStepActionButtons;
