import { SVGProps, useState } from 'react';

import SVGMorph from '@/models/utils/SVGMorph';
import { SvgMorphType } from '@/models/interfaces/svgMorphInfo';
import { SewingKitItem } from '@/models/interfaces/sewingKitItem';

interface Props extends SVGProps<SVGSVGElement> {
	paths: SvgMorphType;
	imgSrc: string;
	item: SewingKitItem;
}

const FavoritableItemCard: React.FC<Props> = ({ paths, imgSrc, item }) => {
	const uniqueId = `pattern_${imgSrc}`;
	const [isCardHovered, setIsCardHovered] = useState<boolean>(false);

	return (
		<svg
			width='100%'
			height='100%'
			viewBox='0 0 412 539'
			fill='black'
			onMouseEnter={() => setIsCardHovered(true)}
			onMouseLeave={() => setIsCardHovered(false)}
			className={isCardHovered ? 'hovered' : ''}
		>
			<defs>
				<pattern id={uniqueId} patternContentUnits='objectBoundingBox' width='1' height='1'>
					<use href={`#image_${uniqueId}`} transform='matrix(0.00121134 0 0 0.000925926 -0.662891 0)' />
				</pattern>
				<mask id='darkMask'>
					<SVGMorph pathsInfo={paths} fill='white' />
				</mask>
				<image id={`image_${uniqueId}`} width='1920px' height='1080px' href={imgSrc} />
			</defs>

			<SVGMorph pathsInfo={paths} fill={`url(#${uniqueId})`} />

			<g mask='url(#darkMask)'>
				<rect
					width='100%'
					height='100%'
					fill='rgba(0, 0, 0, 0.5)'
					style={{
						opacity: isCardHovered ? 1 : 0,
						transition: 'opacity 0.1s ease-in',
					}}
				/>
				<text
					x='50%'
					y='90%'
					textAnchor='middle'
					fill='white'
					className='font-main text-3xl whitespace-pre'
					style={{
						opacity: isCardHovered ? 1 : 0,
						transition: 'opacity 0.1s ease-in',
					}}
				>
					{item.color}
				</text>
			</g>
		</svg>
	);
};

export default FavoritableItemCard;
