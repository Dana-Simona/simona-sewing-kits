interface Props {
    className?: string;
    imgSrc: string;
}

const ActionOutfits: React.FC<Props> = ({ className, imgSrc }) => {
    return (
        <svg
            width='506'
            height='314'
            viewBox='0 0 506 314'
            fill='none'
            xmlns='http://www.w3.org/2000/svg'
            className={className}
        >
            <g filter='url(#filter0_d_205_318)'>
                <path
                    d='M11.5354 177.963C11.1324 164.14 10.9309 157.229 11.7223 151.47C15.8926 121.123 39.3108 97.0118 69.524 91.9589C75.2575 91 82.1715 91 95.9995 91H323.5C362.232 91 381.598 91 396.429 98.4522C409.878 105.21 420.79 116.122 427.548 129.571C435 144.402 435 163.768 435 202.5V202.5C435 241.232 435 260.598 427.548 275.429C420.79 288.878 409.878 299.79 396.429 306.548C381.598 314 362.232 314 323.5 314H190C175.082 314 162.984 301.918 162.964 287V287C162.943 272.082 150.845 260 135.927 260H87.3916C82.2922 260 79.7426 260 77.5733 259.865C43.1072 257.723 15.353 230.766 12.2071 196.377C12.0091 194.213 11.9348 191.664 11.7862 186.567L11.5354 177.963Z'
                    fill='url(#pattern0_205_318)'
                    shape-rendering='crispEdges'
                />
            </g>
            <defs>
                <filter
                    id='filter0_d_205_318'
                    x='0.980663'
                    y='0.799999'
                    width='504.219'
                    height='313.2'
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
                        dx='30'
                        dy='-50'
                    />
                    <feGaussianBlur stdDeviation='20.1' />
                    <feComposite
                        in2='hardAlpha'
                        operator='out'
                    />
                    <feColorMatrix
                        type='matrix'
                        values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.21 0'
                    />
                    <feBlend
                        mode='normal'
                        in2='BackgroundImageFix'
                        result='effect1_dropShadow_205_318'
                    />
                    <feBlend
                        mode='normal'
                        in='SourceGraphic'
                        in2='effect1_dropShadow_205_318'
                        result='shape'
                    />
                </filter>
                <pattern
                    id='pattern0_205_318'
                    patternContentUnits='objectBoundingBox'
                    width='1'
                    height='1'
                >
                    <use
                        href='#image0_205_318'
                        transform='matrix(0.0018054 0 0 0.00340614 -0.00469484 -0.197309)'
                    />
                </pattern>
                <image
                    id='image0_205_318'
                    width='564'
                    height='564'
                    href={imgSrc}
                />
            </defs>
        </svg>
    );
};

export default ActionOutfits;
