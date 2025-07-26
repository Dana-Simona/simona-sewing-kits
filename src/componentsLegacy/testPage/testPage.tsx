'use client';
import React, { useState } from 'react';
import { Easing } from 'framer-motion';

import ImagedSvg from './testAnimation2';

export interface ShapeShiftInfo {
	path: string;
	duration?: number;
	ease?: Easing | Easing[] | undefined;
}

enum animationState {
	APPEAR,
	HOVER,
	HOVER_LEAVE,
}

const TestPage = () => {
	const [exploreState, setExploreState] = useState<animationState>(animationState.APPEAR);

	const explorePaths: string[] = [
		// 0 - first appearance
		'M0 108C0 72.5648 0 54.8472 6.26657 41.0509C13.2712 25.6297 25.6297 13.2712 41.0509 6.26657C54.8472 0 72.5648 0 108 0H229C264.435 0 282.153 0 295.949 6.26657C311.37 13.2712 323.729 25.6297 330.733 41.0509C337 54.8472 337 72.5648 337 108C337 143.435 337 161.153 330.733 174.949C323.729 190.37 311.37 202.729 295.949 209.733C282.153 216 264.435 216 229 216H108C72.5648 216 54.8472 216 41.0509 209.733C25.6297 202.729 13.2712 190.37 6.26657 174.949C0 161.153 0 143.435 0 108Z',
		// 1 - default state
		'M0 108C0 72.5648 0 54.8472 6.26657 41.0509C13.2712 25.6297 25.6297 13.2712 41.0509 6.26657C54.8472 0 72.5648 0 108 0H266.067C296.366 0 314.423 33.7846 297.588 58.9761L293.156 65.6078C280.688 84.2654 290.556 109.64 312.354 114.971V114.971C326.822 118.51 337 131.478 337 146.373V162.775C337 192.17 313.17 216 283.775 216H108C72.5648 216 54.8472 216 41.0509 209.733C25.6297 202.729 13.2712 190.37 6.26657 174.949C0 161.153 0 143.435 0 108V108Z',
		// 2 - hover state
		'M0 108C0 72.5648 0 54.8472 6.26657 41.0509C13.2712 25.6297 25.6297 13.2712 41.0509 6.26657C54.8472 0 72.5648 0 108 0H261.758C292.229 0 309.269 35.1479 290.395 59.0696L286.88 63.5246C270.986 83.6686 282.957 113.459 308.37 117.005C324.784 119.295 337 133.334 337 149.908V165.202C337 193.257 314.257 216 286.202 216H108C72.5648 216 54.8472 216 41.0509 209.733C25.6297 202.729 13.2712 190.37 6.26657 174.949C0 161.153 0 143.435 0 108Z',
	];

	const exploreAppear: ShapeShiftInfo[] = [
		{ path: explorePaths[0], duration: 0.3, ease: 'easeOut' },
		{ path: explorePaths[1] },
	];
	const exploreHover: ShapeShiftInfo[] = [{ path: explorePaths[1], duration: 0.5 }, { path: explorePaths[2] }];
	const exploreHoverLeave: ShapeShiftInfo[] = [{ path: explorePaths[2], duration: 0.5 }, { path: explorePaths[1] }];

	const animateExplorePaths = (): ShapeShiftInfo[] => {
		if (exploreState === animationState.HOVER) {
			return exploreHover;
		} else if (exploreState === animationState.HOVER_LEAVE) {
			return exploreHoverLeave;
		}
		return exploreAppear;
	};

	return (
		<>
			<div className='bg-slate-700 w-fit h-80 cursor-pointer'>
				<ImagedSvg
					className='scale-125 mx-16 my-16'
					imgSrc='/placeholders/outfitPic2.jpg'
					onMouseEnter={() => setExploreState(animationState.HOVER)}
					onMouseLeave={() => setExploreState(animationState.HOVER_LEAVE)}
					paths={animateExplorePaths()}
					// paths={isMouseHover ? exploreHover : exploreHoverLeave}
				/>
				{/* <ImagedSvg
					className='scale-125 mx-16 my-16'
					imgSrc='/placeholders/outfitPic2.jpg'
					onMouseEnter={() => setIsMouseHover(true)}
					onMouseLeave={() => setIsMouseHover(false)}
					paths={isMouseHover ? secondShapeOnHover : secondShapeOnHoverLeave}
				/> */}
			</div>
		</>
	);
};

export default TestPage;
