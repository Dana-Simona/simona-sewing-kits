interface Props {
    title: string;
    icon: React.ReactElement;
    onClick: () => void;
}

const VideoStepActionButton: React.FC<Props> = ({ title, onClick, icon }) => {
    return (
        <div
            {...onClick}
            className={`${
                title === 'back' ? 'bg-titleGreen' : 'bg-primaryPink'
            } w-14 h-14 rounded-full flex justify-center items-center cursor-pointer`}
        >
            {icon}
        </div>
    );
};

export default VideoStepActionButton;
