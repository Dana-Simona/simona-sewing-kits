import { SVGProps } from 'react';

import SVGMorph from '@/models/utils/SVGMorph';
import { SvgMorphType } from '@/models/interfaces/svgMorphInfo';

interface Props extends SVGProps<SVGSVGElement> {
	paths: SvgMorphType;
	imgSrc: string;
}

const FavoritableItemCard: React.FC<Props> = ({ paths, imgSrc, ...props }) => {
	const uniqueId = `pattern_${imgSrc}`;
	
	return (
		<svg {...props} width='100%' height='100%' viewBox='0 0 412 539' fill='black'>
			<SVGMorph pathsInfo={paths} fill={`url(#${uniqueId})`} />
			<defs>
				<pattern id={uniqueId} patternContentUnits='objectBoundingBox' width='1' height='1'>
					<use href={`#image_${uniqueId}`} transform='matrix(0.00121134 0 0 0.000925926 -0.662891 0)' />
				</pattern>
				<image
					id={`image_${uniqueId}`}
					width='1920px'
					height='1080px'
					href={imgSrc}
				/>
			</defs>
		</svg>
	);
};

export default FavoritableItemCard;
