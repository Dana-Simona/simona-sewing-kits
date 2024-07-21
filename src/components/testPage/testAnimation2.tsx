import SVGMorph from '../../models/utils/SVGMorph';
import { ShapeShiftInfo } from './testPage';

interface Props {
	className?: string;
	imgSrc: string;
	paths: ShapeShiftInfo[];
}

const TestAnimation: React.FC<Props> = ({ className, imgSrc, paths }) => {
	return (
		<svg
			width='337'
			height='216'
			viewBox='0 0 337 216'
			fill='none'
			xmlns='http://www.w3.org/2000/svg'
			className={className}
		>
			<g id='Rectangle_18' filter='url(#filter0_d_430_100)'>
				<SVGMorph
					pathsInfo={paths}
					fill='url(#pattern0_430_100)'
				/>
			</g>

			<defs>
				<pattern id='pattern0_430_100' patternContentUnits='objectBoundingBox' width='1' height='1'>
					<use href='#image0_430_100' transform='matrix(0.0017762 0 0 0.0027712 0 -0.248224)'></use>
				</pattern>
				<image id='image0_430_100' data-name='image.png' width='563' height='540' href={imgSrc} />
			</defs>
		</svg>
	);
};

export default TestAnimation;
