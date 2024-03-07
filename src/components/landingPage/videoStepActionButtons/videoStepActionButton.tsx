interface Props {
    title: string;
    onClick: () => void;
}

const VideoStepActionButton: React.FC<Props> = ({ title, onClick }) => {
    return (
        <div className={`${title === 'back' ? 'bg-titleGreen' : 'bg-primaryPink'} w-10 h-10 rounded-3xl flex justify-center items-center`}>
            {title}
        </div>
    );
};

export default VideoStepActionButton;
