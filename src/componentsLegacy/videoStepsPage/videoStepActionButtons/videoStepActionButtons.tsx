import PrevVideoIcon from '@/assets/icons/prevVideoIcon';
import NextVideoIcon from '@/assets/icons/nextVideoIcon';
import VideoStepActionButton from './videoStepActionButton';
import BackToVideosIcon from '@/assets/icons/backToVideosIcon';

const VideoStepActionButtons: React.FC = () => {
    return (
        <div className='w-[4.5svw] h-[22svh] absolute bottom-0 left-4 mb-[5vh] flex flex-col gap-5 items-center '>
            <VideoStepActionButton
                title='prev'
                icon={<PrevVideoIcon />}
                onClick={() => {}}
            />
            <VideoStepActionButton
                title='next'
                icon={<NextVideoIcon />}
                onClick={() => {}}
            />
            <VideoStepActionButton
                title='back'
                icon={<BackToVideosIcon />}
                onClick={() => {}}
            />
        </div>
    );
};

export default VideoStepActionButtons;
