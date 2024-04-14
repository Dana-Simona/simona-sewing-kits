interface Props {
    className?: string;
    imgSrc: string;
}

const ActionExploreMore: React.FC<Props> = ({ className, imgSrc }) => {
    return (
        <svg
            width='501'
            height='414'
            viewBox='0 0 501 414'
            fill='none'
            xmlns='http://www.w3.org/2000/svg'
            className={className}
        >
            <g filter='url(#filter0_d_205_300)'>
                <path
                    d='M58 247C58 211.565 58 193.847 64.2666 180.051C71.2712 164.63 83.6297 152.271 99.0509 145.267C112.847 139 130.565 139 166 139H324.067C354.366 139 372.423 172.785 355.588 197.976L351.156 204.608C338.688 223.265 348.556 248.64 370.354 253.971V253.971C384.822 257.51 395 270.478 395 285.373V301.775C395 331.17 371.17 355 341.775 355H166C130.565 355 112.847 355 99.0509 348.733C83.6297 341.729 71.2712 329.37 64.2666 313.949C58 300.153 58 282.435 58 247V247Z'
                    fill='url(#pattern0_205_300)'
                />
            </g>
            <defs>
                <filter
                    id='filter0_d_205_300'
                    x='-33.8'
                    y='0.199997'
                    width='534.6'
                    height='413.6'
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
                    <feOffset
                        dx='7'
                        dy='-40'
                    />
                    <feGaussianBlur stdDeviation='49.4' />
                    <feColorMatrix
                        type='matrix'
                        values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1 0'
                    />
                    <feBlend
                        mode='normal'
                        in2='BackgroundImageFix'
                        result='effect1_dropShadow_205_300'
                    />
                    <feBlend
                        mode='normal'
                        in='SourceGraphic'
                        in2='effect1_dropShadow_205_300'
                        result='shape'
                    />
                </filter>
                <pattern
                    id='pattern0_205_300'
                    patternContentUnits='objectBoundingBox'
                    width='1'
                    height='1'
                >
                    <use
                        href='#image0_205_300'
                        transform='matrix(0.0017762 0 0 0.0027712 0 -0.248224)'
                    />
                </pattern>
                <image
                    id='image0_205_300'
                    width='563'
                    height='540'
                    href={imgSrc}
                />
            </defs>
        </svg>
    );
};

export default ActionExploreMore;
