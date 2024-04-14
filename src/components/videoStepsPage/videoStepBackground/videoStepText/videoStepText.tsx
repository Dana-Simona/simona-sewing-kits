import TextSeparation from '@/commons/textSeparation/textSeparation';
import VideoStepTextbox from './videoStepTextbox';

const placeholderText =
    'Thread the twin needle: \n thread one thread through the machine as you normally would, pull in through the left needle \n thread the second thread from a bobbin as you normally would, but don’t pull in thorough the top hook of the needles, pull through the right needle';

const VideoStepText: React.FC = () => {
    return (
        <>
            <VideoStepTextbox />
            <div className='w-[25rem] h-[30rem] z-10 absolute top-[6svh] left-[1svw] pl-14 pt-11 text-[2rem] text-white font-thin leading-9 '>
                <TextSeparation text={placeholderText} />
            </div>
        </>
    );
};

export default VideoStepText;
