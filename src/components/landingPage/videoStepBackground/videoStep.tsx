'use client';
import dynamic from 'next/dynamic';
const ReactPlayer = dynamic(() => import('react-player'), { ssr: false });

const VideoStep: React.FC = () => {
    return (
        <div className='w-full h-full &.video- *:rounded-3xl'>
            <ReactPlayer
                width='100%'
                height='100%'
                url='/placeholderVideo.mp4'
                controls
                playing
                loop
                // style={{ borderRadius: '50px' }}
                config={{
                    
                }}
            />
            <source
                src='/placeholderVideo.mp4'
                type='video/mp4'
            />
        </div>
    );
};

export default VideoStep;
