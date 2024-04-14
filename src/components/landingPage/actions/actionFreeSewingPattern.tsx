interface Props {
    className?: string;
    imgSrc: string;
}

const ActionFreeSewingPattern: React.FC<Props> = ({ className, imgSrc }) => {
    return (
        <svg
            width='434'
            height='274'
            viewBox='0 0 434 274'
            fill='none'
            xmlns='http://www.w3.org/2000/svg'
            className={className}
        >
            <g filter='url(#filter0_d_205_305)'>
                <path
                    d='M44.492 90.4373C49.4037 61.3185 74.6192 40 104.149 40H217.5H281.5C317.405 40 335.358 40 349.306 46.43C364.442 53.4079 376.592 65.5576 383.57 80.6938C390 94.6415 390 112.594 390 148.5V200.922C390 231.341 365.34 256 334.921 256H327C300.814 256 279.632 234.686 279.795 208.5C279.957 182.314 258.775 161 232.589 161H104.149C66.7161 161 38.2659 127.349 44.492 90.4373Z'
                    fill='url(#pattern0_205_305)'
                />
            </g>
            <defs>
                <filter
                    id='filter0_d_205_305'
                    x='0.133789'
                    y='0.5'
                    width='433.366'
                    height='303'
                    filterUnits='userSpaceOnUse'
                    color-interpolation-filters='sRGB'
                >
                    <feFlood
                        flood-opacity='0'
                        result='BackgroundImageFix'
                    />
                    <feColorMatrix
                        in='SourceAlpha'
                        type='matrix'
                        values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0'
                        result='hardAlpha'
                    />
                    <feOffset dy='4' />
                    <feGaussianBlur stdDeviation='21.75' />
                    <feColorMatrix
                        type='matrix'
                        values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.5 0'
                    />
                    <feBlend
                        mode='normal'
                        in2='BackgroundImageFix'
                        result='effect1_dropShadow_205_305'
                    />
                    <feBlend
                        mode='normal'
                        in='SourceGraphic'
                        in2='effect1_dropShadow_205_305'
                        result='shape'
                    />
                </filter>
                <pattern
                    id='pattern0_205_305'
                    patternContentUnits='objectBoundingBox'
                    width='1'
                    height='1'
                >
                    <use
                        href='#image0_205_305'
                        transform='matrix(0.00177913 0 0 0.00294389 0.0421267 -0.203827)'
                    />
                </pattern>
                <image
                    id='image0_205_305'
                    width='563'
                    height='801'
                    href={imgSrc}
                />
            </defs>
        </svg>
    );
};

export default ActionFreeSewingPattern;
