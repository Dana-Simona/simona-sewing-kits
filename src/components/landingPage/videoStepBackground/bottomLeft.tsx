import { bgClassName } from '../landingPage';

const BottomLeftVideoStepBg: React.FC = () => {
    return (
        <svg
            width='683'
            height='161'
            viewBox='0 0 683 161'
            fill='none'
            xmlns='http://www.w3.org/2000/svg'
            className={`${bgClassName} left-[4.3rem] bottom-0`}
        >
            <path
                d='M0.0314553 0.500122L25 0.500007L25 95.9126C25 118.004 42.9086 135.913 65 135.913H682.676V161H56.0313C25.1034 161 0.0312821 135.928 0.0313216 105L0.0314553 0.500122Z'
                fill='#716F6E'
            />
        </svg>
    );
};

export default BottomLeftVideoStepBg;
