const ArrowIndicator: React.FC<{ className?: string }> = ({ className }) => {
    return (
        <svg
            width='201'
            height='214'
            viewBox='0 0 201 214'
            fill='none'
            xmlns='http://www.w3.org/2000/svg'
            className={className}
        >
            <path
                d='M5.9993 1.5C5.9993 1.5 -8.5 57.5 14.9997 100.5C37.4064 141.5 85.5 128.5 97.9997 109.5C106.62 96.3966 105.503 62 81.4997 57.5C64.3024 54.2759 47.9029 69.9677 42.9997 85C31.6692 119.737 43.0252 163.16 73.9966 185.5C106.186 208.719 158.57 217.987 182.23 178.554'
                stroke='black'
                stroke-width='3'
                stroke-linecap='round'
            />
            <path
                d='M152.512 173.602C156.052 173.307 192.5 168 192.5 168C193.517 173.464 198.74 204 198.74 211.575'
                stroke='black'
                stroke-width='3'
                stroke-linecap='round'
            />
        </svg>
    );
};

export default ArrowIndicator;
