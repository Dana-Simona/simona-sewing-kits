'use client';
import React, { useState } from 'react';
import { Easing } from 'framer-motion';

import ImagedSvg from './testAnimation2';

export interface ShapeShiftInfo {
	path: string;
	duration?: number;
	ease?: Easing | Easing[] | undefined;
}

const TestPage = () => {
	const [isMouseHover, setIsMouseHover] = useState<boolean>(false);

	const shapeShiftInfo: string[] = [
		// 0 - default state
		'M0 108C0 72.5648 0 54.8472 6.26657 41.0509C13.2712 25.6297 25.6297 13.2712 41.0509 6.26657C54.8472 0 72.5648 0 108 0H266.067C296.366 0 314.423 33.7846 297.588 58.9761L293.156 65.6078C280.688 84.2654 290.556 109.64 312.354 114.971V114.971C326.822 118.51 337 131.478 337 146.373V162.775C337 192.17 313.17 216 283.775 216H108C72.5648 216 54.8472 216 41.0509 209.733C25.6297 202.729 13.2712 190.37 6.26657 174.949C0 161.153 0 143.435 0 108V108Z',
		// 1 - first appearance
		'M0 108C0 72.5648 0 54.8472 6.26657 41.0509C13.2712 25.6297 25.6297 13.2712 41.0509 6.26657C54.8472 0 72.5648 0 108 0H229C264.435 0 282.153 0 295.949 6.26657C311.37 13.2712 323.729 25.6297 330.733 41.0509C337 54.8472 337 72.5648 337 108C337 143.435 337 161.153 330.733 174.949C323.729 190.37 311.37 202.729 295.949 209.733C282.153 216 264.435 216 229 216H108C72.5648 216 54.8472 216 41.0509 209.733C25.6297 202.729 13.2712 190.37 6.26657 174.949C0 161.153 0 143.435 0 108Z',
	];

	const shapeOnHover: ShapeShiftInfo[] = [
		{ path: shapeShiftInfo[0], duration: 0.1 },
		{ path: shapeShiftInfo[1] },
		{ path: shapeShiftInfo[0] },
		{ path: shapeShiftInfo[1] },
	];

	const shapeOnHoverLeave: ShapeShiftInfo[] = [
		{ path: shapeShiftInfo[0] },
		{ path: shapeShiftInfo[1] },
		{ path: shapeShiftInfo[0] },
		{ path: shapeShiftInfo[1] },
	];

	return (
		<>
			<div
				className='bg-slate-700 w-fit h-80 cursor-pointer'
				onMouseEnter={() => setIsMouseHover(true)}
				onMouseLeave={() => setIsMouseHover(false)}
			>
				<ImagedSvg
					className='scale-125 mx-16 my-16'
					imgSrc='/placeholders/outfitPic2.jpg'
					paths={isMouseHover ? shapeOnHover : shapeOnHoverLeave}
				/>
			</div>
		</>
	);
};

export default TestPage;
