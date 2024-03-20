import VideoStepTextbox from './videoStepTextbox';

const placeholderText =
    'Thread the twin needle: \n thread one thread through the machine as you normally would, pull in through the left needle \n thread the second thread from a bobbin as you normally would, but don’t pull in thorough the top hook of the needles, pull through the right needle';

const VideoStepText: React.FC = () => {
    const textSeparation = placeholderText.split('\n');

    return (
        <>
            <VideoStepTextbox />
            <div className='w-[19.5svw] h-[50svh] z-10 absolute top-[6svh] left-[1svw] px-12 text-2xl text-white font-thin leading-8'>
                {textSeparation.map((text) => (
                    <span>
                        {text}
                        <br />
                        <br />
                    </span>
                ))}
            </div>
        </>
    );
};

export default VideoStepText;
