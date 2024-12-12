
interface Props {
    className?: string;
    imgSrc: string;
}

const ActionFreeSewingPattern: React.FC<Props> = ({ className, imgSrc }) => {

    return (
        <svg
            width='347'
            height='216'
            viewBox='0 0 347 216'
            fill='#fff'
            xmlns='http://www.w3.org/2000/svg'
            className={className}
        >
            <defs>
                <clipPath id='clipPath_freePatterns'>
                    <path
                        d='M0.9022 50.4373C5.81381 21.3185 31.0294 0 60.5595 0H173.91H237.91C273.815 0 291.768 0 305.716 6.42998C320.852 13.4079 333.002 25.5576 339.98 40.6938C346.41 54.6415 346.41 72.5943 346.41 108.5V108.5V160.922C346.41 191.341 321.75 216 291.331 216H283.411C257.224 216 236.042 194.686 236.205 168.5V168.5C236.368 142.314 215.185 121 188.999 121H60.5595C23.1263 121 -5.3239 87.3491 0.9022 50.4373V50.4373Z'
                    />
                </clipPath>
            </defs>
            <g clipPath='url(#clipPath_freePatterns)'>
                <image
                    id='image0_479_90'
                    data-name='Checker.png'
                    width='380'
                    height='250'
                    x='-16.5'
                    y='-17'
                    href={imgSrc}
                    preserveAspectRatio='xMidYMid slice'
                    className='parallaxAction-patterns'
                />
            </g>
        </svg>
    );
};

export default ActionFreeSewingPattern;
