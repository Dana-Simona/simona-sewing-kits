import { useRef } from "react";

interface Props {
    className?: string;
    imgSrc: string;
}

const TestAnimation: React.FC<Props> = ({ className, imgSrc }) => {
    const animateRef = useRef<SVGAnimateElement>(null);

    const forwardAnimateRef = useRef<SVGAnimateElement>(null);
    const reverseAnimateRef = useRef<SVGAnimateElement>(null);

    const handleMouseOver = () => {
        if (forwardAnimateRef.current) {
            forwardAnimateRef.current.beginElement();
        }
    };

    const handleMouseLeave = () => {
        if (reverseAnimateRef.current) {
            reverseAnimateRef.current.beginElement();
        }
    };

    return (
        <svg
            width="337"
            height="216"
            viewBox="0 0 337 216" fill="none" xmlns="http://www.w3.org/2000/svg"
            className={className}
            onMouseOver={handleMouseOver}
            onMouseLeave={handleMouseLeave}
        >
            <g id="Rectangle_18" filter="url(#filter0_d_430_100)">
                <path
                    d="M0 108C0 72.5648 0 54.8472 6.26657 41.0509C13.2712 25.6297 25.6297 13.2712 41.0509 6.26657C54.8472 0 72.5648 0 108 0L266.067 0C296.366 0 314.423 33.7846 297.588 58.9761L293.156 65.6078C280.688 84.2654 290.556 109.64 312.354 114.971L312.354 114.971C326.822 118.51 337 131.478 337 146.373L337 162.775C337 192.17 313.17 216 283.775 216L108 216C72.5648 216 54.8472 216 41.0509 209.733C25.6297 202.729 13.2712 190.37 6.26657 174.949C0 161.153 0 143.435 0 108L0 108Z" fill="url(#pattern0_430_100)"
                >
                    <animate
                        ref={forwardAnimateRef}
                        attributeName="d"
                        values="M0 108C0 72.5648 0 54.8472 6.26657 41.0509C13.2712 25.6297 25.6297 13.2712 41.0509 6.26657C54.8472 0 72.5648 0 108 0L266.067 0C296.366 0 314.423 33.7846 297.588 58.9761L293.156 65.6078C280.688 84.2654 290.556 109.64 312.354 114.971L312.354 114.971C326.822 118.51 337 131.478 337 146.373L337 162.775C337 192.17 313.17 216 283.775 216L108 216C72.5648 216 54.8472 216 41.0509 209.733C25.6297 202.729 13.2712 190.37 6.26657 174.949C0 161.153 0 143.435 0 108L0 108Z;M0 107.357C0 72.7004 0 55.3722 5.85773 41.9684C12.9177 25.8136 25.8136 12.9177 41.9684 5.85773C55.3722 0 72.4885 0 106.721 0L258.768 0C289.645 0 306.39 36.1324 286.431 59.6919L282.689 64.1092C265.009 84.9796 278.603 117.087 305.895 118.916L305.895 118.916C323.4 120.089 337 134.63 337 152.175L337 166.91C337 194.022 315.022 216 287.91 216L108 216C72.5648 216 54.8472 216 41.0509 209.733C25.6297 202.729 13.2712 190.37 6.26657 174.949C0 161.153 0 143.221 0 107.357L0 107.357Z"
                        begin="indefinite"
                        dur="0.3s"
                        fill="freeze"
                        calcMode="linear"
                        keyTimes="0;1"
                    />
                    <animate
                        ref={reverseAnimateRef}
                        attributeName="d"
                        values="M0 107.357C0 72.7004 0 55.3722 5.85773 41.9684C12.9177 25.8136 25.8136 12.9177 41.9684 5.85773C55.3722 0 72.4885 0 106.721 0L258.768 0C289.645 0 306.39 36.1324 286.431 59.6919L282.689 64.1092C265.009 84.9796 278.603 117.087 305.895 118.916L305.895 118.916C323.4 120.089 337 134.63 337 152.175L337 166.91C337 194.022 315.022 216 287.91 216L108 216C72.5648 216 54.8472 216 41.0509 209.733C25.6297 202.729 13.2712 190.37 6.26657 174.949C0 161.153 0 143.221 0 107.357L0 107.357Z;M0 108C0 72.5648 0 54.8472 6.26657 41.0509C13.2712 25.6297 25.6297 13.2712 41.0509 6.26657C54.8472 0 72.5648 0 108 0L266.067 0C296.366 0 314.423 33.7846 297.588 58.9761L293.156 65.6078C280.688 84.2654 290.556 109.64 312.354 114.971L312.354 114.971C326.822 118.51 337 131.478 337 146.373L337 162.775C337 192.17 313.17 216 283.775 216L108 216C72.5648 216 54.8472 216 41.0509 209.733C25.6297 202.729 13.2712 190.37 6.26657 174.949C0 161.153 0 143.435 0 108L0 108Z"
                        begin="indefinite"
                        dur="0.3s"
                        fill="freeze"
                        calcMode="linear"
                        keyTimes="0;1"
                    />
                </path>
            </g>
            <defs>
                <filter id="filter0_d_430_100" x="-91.8" y="-138.8" width="534.6" height="413.6" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                    <feFlood flood-opacity="0" result="BackgroundImageFix" />
                    <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1 0" />
                    <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_430_100">
                    </feBlend>
                    <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_430_100" result="shape">
                    </feBlend>
                    <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_430_100" result="shape">
                    </feBlend>
                </filter>
                <pattern
                    id="pattern0_430_100"
                    patternContentUnits="objectBoundingBox"
                    width="1" height="1"
                >
                    <use href="#image0_430_100" transform="matrix(0.0017762 0 0 0.0027712 0 -0.248224)">
                    </use>

                </pattern>
                <image
                    id="image0_430_100"
                    data-name="image.png"
                    width="563"
                    height="540"
                    href={imgSrc}
                />
            </defs>
        </svg>
    );
};

export default TestAnimation;
