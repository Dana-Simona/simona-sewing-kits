interface Props {
	className?: string;
	imgSrc: string;
}

const ActionOutfits: React.FC<Props> = ({ className, imgSrc }) => {
	return (
		<svg
			width='424'
			height='223'
			viewBox='0 0 424 223'
			fill='none'
			xmlns='http://www.w3.org/2000/svg'
			className={className}
		>
			<defs>
				<clipPath id='clipPath_outfits'>
					<path d='M0.53535 86.9625C0.132373 73.1404 -0.0691161 66.2293 0.722268 60.4703C4.89256 30.1227 28.3108 6.01179 58.524 0.958876C64.2575 0 71.1715 0 84.9995 0H312.5C351.232 0 370.598 0 385.429 7.45224C398.878 14.2099 409.79 25.1224 416.548 38.5711C424 53.402 424 72.768 424 111.5V111.5C424 150.232 424 169.598 416.548 184.429C409.79 197.878 398.878 208.79 385.429 215.548C370.598 223 351.232 223 312.5 223H179C164.082 223 151.984 210.918 151.964 196V196C151.943 181.082 139.845 169 124.927 169H76.3916C71.2922 169 68.7426 169 66.5733 168.865C32.1072 166.723 4.353 139.766 1.20711 105.377C1.00911 103.213 0.934807 100.664 0.786201 95.5667L0.53535 86.9625Z' />
				</clipPath>
			</defs>
			<g clipPath='url(#clipPath_outfits)'>
				<image
					id='image0_479_105'
					data-name='Checker.png'
					width='460'
					height='280'
					x='-18'
					y='-18'
					href={imgSrc}
					preserveAspectRatio='xMidYMid slice'
					className='parallaxAction-outfits'
				/>
			</g>
		</svg>
	);
};

export default ActionOutfits;
