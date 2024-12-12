'use client';
import useParallaxEffect from '@/components/landingPage/useParallaxEffect';

interface Props {
	className?: string;
	imgSrc: string;
}

const ActionExploreMore: React.FC<Props> = ({ className, imgSrc }) => {
	useParallaxEffect('.parallaxAction-explore', { strength: -5, hoverOnly: true });
	useParallaxEffect('.parallaxAction-patterns', { strength: -5, hoverOnly: true });
	useParallaxEffect('.parallaxAction-outfits', { strength: -5, hoverOnly: true });

	return (
		<svg width='337' height='216' viewBox='0 0 337 216' xmlns='http://www.w3.org/2000/svg' className={className}>
			<defs>
				<clipPath id='clipPath_exploreMore'>
					<path
						id='explore more base'
						d='M0 108C0 72.5648 0 54.8472 6.26657 41.0509C13.2712 25.6297 25.6297 13.2712 41.0509 6.26657C54.8472 0 72.5648 0 108 0H266.067C296.366 0 314.423 33.7846 297.588 58.9761L293.156 65.6078C280.688 84.2654 290.556 109.64 312.354 114.971V114.971C326.822 118.51 337 131.478 337 146.373V162.775C337 192.17 313.17 216 283.775 216H108C72.5648 216 54.8472 216 41.0509 209.733C25.6297 202.729 13.2712 190.37 6.26657 174.949C0 161.153 0 143.435 0 108V108Z'
					/>
				</clipPath>
			</defs>
			<g clipPath='url(#clipPath_exploreMore)'>
				<image
					id='image0_434_130'
					data-name='Checker.png'
					width='380'
					height='250'
					x='-21.5'
					y='-17'
					href={imgSrc}
					preserveAspectRatio='xMidYMid slice'
					className='parallaxAction-explore'
				/>
			</g>
		</svg>
	);
};

export default ActionExploreMore;
