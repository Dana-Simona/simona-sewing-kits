import { bgClassName } from '../landingPage';

const TopLeftVideoStepBg: React.FC = () => {
    return (
        <svg
            width='752'
            height='555'
            viewBox='0 0 752 555'
            fill='none'
            xmlns='http://www.w3.org/2000/svg'
            className={`${bgClassName} left-0 top-0`}
        >
            <path
                d='M0 56C0 25.072 25.0721 0 56 0H751.676V25.0877L412.314 24.6202C390.201 24.5898 372.259 42.5073 372.259 64.6202V461.434C372.259 492.362 347.187 517.434 316.259 517.434H126C108.327 517.434 94 531.761 94 549.434V554.5H69.0315L69.0315 551.95C69.0315 532.887 53.5783 517.434 34.5157 517.434V517.434C15.4532 517.434 0 501.981 0 482.919V56Z'
                fill='#716F6E'
            />
        </svg>
    );
};

export default TopLeftVideoStepBg;
