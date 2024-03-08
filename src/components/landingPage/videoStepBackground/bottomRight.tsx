import { bgClassName } from '../landingPage';

const BottomRightVideoStepBg: React.FC = () => {
    return (
        <svg
            width='760'
            height='353'
            viewBox='0 0 760 353'
            fill='none'
            xmlns='http://www.w3.org/2000/svg'
            className={`${bgClassName} right-0 bottom-0`}
        >
            <path
                d='M760.001 0.5V297C760.001 327.928 734.929 353 704.001 353H0.654297V327.912H695.456C717.548 327.912 735.456 310.004 735.456 287.912V0.5H760.001Z'
                fill='#716F6E'
            />
        </svg>
    );
};

export default BottomRightVideoStepBg;
