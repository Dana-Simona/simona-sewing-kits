import { bgClassName } from '../landingPage';

const TopRightVideoStepBg: React.FC = () => {
    return (
        <svg
            width='760'
            height='363'
            viewBox='0 0 760 363'
            fill='none'
            xmlns='http://www.w3.org/2000/svg'
            className={`${bgClassName} right-0 top-0`}
        >
            <path
                d='M0.654297 0.000976562H704.001C734.929 0.000976562 760.001 25.073 760.001 56.001V362.5H735.456V65.0877C735.456 42.9963 717.548 25.0877 695.456 25.0877H0.654297V0.000976562Z'
                fill='#716F6E'
            />
        </svg>
    );
};

export default TopRightVideoStepBg;
