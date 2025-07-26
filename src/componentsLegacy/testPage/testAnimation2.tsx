import SVGMorph from '../../models/utils/SVGMorph';
import { ShapeShiftInfo } from './testPage';

interface Props extends React.SVGProps<SVGSVGElement> {
	className?: string;
	imgSrc: string;
	paths: ShapeShiftInfo[];
	viewBox: string;
	customKey?: string;
}

const AnimatedSvg: React.FC<Props> = ({ className, imgSrc, paths, viewBox, customKey, ...svgProps }) => {
	return (
		<svg width='100%' height='auto' viewBox={`0 0 ${viewBox}`} fill='none' className={className} {...svgProps}>
			<g id='Rectangle_18' filter='url(#filter0_d_430_100)'>
				<SVGMorph pathsInfo={paths} fill={`url(#pattern0_430_100_${imgSrc}_${customKey})`} isChangedByHover />
			</g>

			<defs>
				<pattern
					id={`pattern0_430_100_${imgSrc}_${customKey}`}
					patternContentUnits='objectBoundingBox'
					width='1'
					height='1'
				>
					<use
						href={`#image0_430_100_${imgSrc}_${customKey}`}
						transform='matrix(0.0017762 0 0 0.0027712 0 -0.248224)'
					></use>
				</pattern>
				<image
					className='h-auto object-cover'
					id={`image0_430_100_${imgSrc}_${customKey}`}
					data-name='image.png'
					width='563'
					height='540'
					href={imgSrc}
				/>
			</defs>
		</svg>
	);
};

export default AnimatedSvg;
