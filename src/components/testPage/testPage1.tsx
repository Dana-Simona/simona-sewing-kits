// 'use client';
// import React, { useEffect, useRef, useState } from 'react';
// import TestAnimation from './testAnimation2';
// import { motion } from 'framer-motion';
// import useMousePosition from './useMousePosition';

// // interface ShapeShiftInfo {
// // 	d: string;
// // 	fill?: string;
// // }

// const getRelativeCoordinates = (event: any, referenceElement: any) => {
// 	console.log(referenceElement.offsetLeft);
// 	const position = {
// 		x: event.pageX,
// 		y: event.pageY,
// 	};

// 	const offset = {
// 		left: referenceElement.offsetLeft,
// 		top: referenceElement.offsetTop,
// 		width: referenceElement.clientWidth,
// 		height: referenceElement.clientHeight,
// 	};

// 	let reference = referenceElement.offsetParent;

// 	while (reference) {
// 		offset.left += reference.offsetLeft;
// 		offset.top += reference.offsetTop;
// 		reference = reference.offsetParent;
// 	}

// 	return {
// 		x: position.x - offset.left,
// 		y: position.y - offset.top,
// 		width: offset.width,
// 		height: offset.height,
// 		centerX: (position.x - offset.left - offset.width / 2) / (offset.width / 2),
// 		centerY: (position.y - offset.top - offset.height / 2) / (offset.height / 2),
// 	};
// };

// const TestPage = () => {
// 	const [index, setIndex] = useState<number>(2);
// 	const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
// 	// const [isOnPic, setIsOnPic] = useState(false);
// 	// const mousePosition = useMousePosition();

// 	const boxRef = useRef(null);

// 	const handleMouseMove = (e: any) => {
// 		setMousePosition(getRelativeCoordinates(e, boxRef.current));
// 	};

// 	const variants = {
// 		main: {
// 			x: mousePosition.x - 40,
// 			y: mousePosition.y - 40,
// 		},
// 		top: {
// 			x: mousePosition.x - 40,
// 			y: mousePosition.y - 40 - 80,
// 		},
// 		bottom: {
// 			x: mousePosition.x - 40,
// 			y: mousePosition.y + 40,
// 		},
// 	};

// 	// const shapeShiftInfo: ShapeShiftInfo[] = [
// 	// 	{
// 	// 		// 0 - default state
// 	// 		// d: 'M0 108C0 72.5648 0 54.8472 6.26657 41.0509C13.2712 25.6297 25.6297 13.2712 41.0509 6.26657C54.8472 0 72.5648 0 108 0H266.067C296.366 0 314.423 33.7846 297.588 58.9761L293.156 65.6078C280.688 84.2654 290.556 109.64 312.354 114.971V114.971C326.822 118.51 337 131.478 337 146.373V162.775C337 192.17 313.17 216 283.775 216H108C72.5648 216 54.8472 216 41.0509 209.733C25.6297 202.729 13.2712 190.37 6.26657 174.949C0 161.153 0 143.435 0 108V108Z',
// 	// 		d: 'M66.6924 1.71961C26.9851 4.16172 3.69237 33.7196 1.69263 67.2196C-0.307108 100.72 -0.807486 117.72 1.69263 152.72C4.19274 187.72 30.819 214.445 70.1926 216.72C109.566 218.994 257.518 218.867 284.193 216.72C310.868 214.572 337.693 195.22 337.693 171.22C337.693 147.22 338.196 159.504 337.693 144.72C337.189 129.935 325.969 118.607 311.192 115.22C296.415 111.832 287.827 103.377 288.192 84.7196C288.558 66.062 303.692 65.7196 303.692 37.7196C303.692 9.71961 284.623 3.85811 252.692 1.71961C220.762 -0.41889 106.4 -0.722496 66.6924 1.71961Z',
// 	// 	},
// 	// 	{
// 	// 		// 1 - on hover
// 	// 		d: 'M0 108C0 72.5648 0 54.8472 6.26657 41.0509C13.2712 25.6297 25.6297 13.2712 41.0509 6.26657C54.8472 0 72.5648 0 108 0H261.758C292.229 0 309.269 35.1479 290.395 59.0696L286.88 63.5246C270.986 83.6686 282.957 113.459 308.37 117.005V117.005C324.784 119.295 337 133.334 337 149.908V165.202C337 193.257 314.257 216 286.202 216H108C72.5648 216 54.8472 216 41.0509 209.733C25.6297 202.729 13.2712 190.37 6.26657 174.949C0 161.153 0 143.435 0 108V108Z',
// 	// 	},
// 	// 	{
// 	// 		// 2 - first appearance
// 	// 		// d: 'M0 108C0 72.5648 0 54.8472 6.26657 41.0509C13.2712 25.6297 25.6297 13.2712 41.0509 6.26657C54.8472 0 72.5648 0 108 0H250.785C262.328 0 268.099 0 272.873 0.660593C305.255 5.141 330.223 31.4369 333.022 64.0067C333.435 68.8088 333.136 74.5722 332.539 86.0992V86.0992C332.461 87.6037 332.422 88.356 332.399 89.1063C332.25 94.0131 332.618 98.9219 333.496 103.752C333.631 104.49 333.781 105.228 334.083 106.704L335.257 112.461C335.586 114.071 335.75 114.876 335.895 115.683C336.533 119.232 336.896 122.826 336.981 126.431C337 127.25 337 128.072 337 129.715V129.715C337 144.847 337 152.413 335.835 158.719C330.564 187.245 308.245 209.564 279.719 214.835C273.413 216 265.847 216 250.715 216H108C72.5648 216 54.8472 216 41.0509 209.733C25.6297 202.729 13.2712 190.37 6.26657 174.949C0 161.153 0 143.435 0 108V108Z'

// 	// 		d: 'M66.6924 3.15724C26.9851 5.59935 3.69237 35.1573 1.69263 68.6573C-0.307108 102.157 -0.807486 119.157 1.69263 154.157C4.19274 189.157 29.1264 214.225 68.5 216.5C107.874 218.775 245.325 217.648 272 215.5C298.675 213.352 337.693 193.5 337.693 138.782V122.72V113V105V72.4376C337.693 12.9376 282 0 240.5 0C199 0 106.4 0.715133 66.6924 3.15724Z',
// 	// 	},
// 	// 	{
// 	// 		// 3 - test no border radius
// 	// 		d: 'M0 0H337L327 112.5L337 216H0V0Z',
// 	// 	},
// 	// 	{
// 	// 		// 4 - test no border radius
// 	// 		d: 'M0.5 0H337.5L276.5 110L337.5 216H0.5V0Z',
// 	// 	},
// 	// 	{
// 	// 		// 5 - test border radius change
// 	// 		d: 'M0 108C0 72.5648 0 54.8472 6.26657 41.0509C13.2712 25.6297 25.6297 13.2712 41.0509 6.26657C54.8472 0 72.5648 0 108 0H233C264.677 0 280.516 0 293.061 5.03195C310.797 12.1465 324.853 26.2031 331.968 43.9394C337 56.4839 337 72.3226 337 104V104V104C337 143.204 337 162.806 329.37 177.779C322.659 190.951 311.951 201.659 298.779 208.37C283.806 216 264.204 216 225 216H108C72.5648 216 54.8472 216 41.0509 209.733C25.6297 202.729 13.2712 190.37 6.26657 174.949C0 161.153 0 143.435 0 108V108Z',
// 	// 	},
// 	// 	{
// 	// 		// 6 - test border radius change
// 	// 		d: 'M0 70C0 37.0017 0 20.5025 10.2513 10.2513C20.5025 0 37.0017 0 70 0H267C299.998 0 316.497 0 326.749 10.2513C337 20.5025 337 37.0017 337 70V104V146C337 178.998 337 195.497 326.749 205.749C316.497 216 299.998 216 267 216H70C37.0017 216 20.5025 216 10.2513 205.749C0 195.497 0 178.998 0 146V70Z',
// 	// 	},
// 	// 	{
// 	// 		// 7 - flat req
// 	// 		d: 'M0 0H337V109V216H0V0Z',
// 	// 	},
// 	// ];

// 	// <div
// 	// 	className="bg-slate-700 w-fit h-80 cursor-pointer"
// 	// 	onMouseEnter={() => setIndex(0)}
// 	// 	onMouseLeave={() => setIndex(2)}
// 	// >
// 	// 	{/* <TestAnimation
// 	// 		className="scale-125 mx-16 my-16"
// 	// 		imgSrc="/placeholders/outfitPic2.jpg"
// 	// 		path={shapeShiftInfo[index].d}
// 	// 	/> */}
// 	// </div>

// 	return (
// 		<div className='w-full h-[100vh] flex justify-center items-center flex-col'>
// 			<div
// 				className='relative'
// 				ref={boxRef}
// 				onMouseMove={(e) => handleMouseMove(e)} //those events dont work properly, try to get the x and y of the ref, (top lrft and bottom right), check if its between those numbers
// 			>
// 				<img src='/placeholders/outfitPic1.jpg' />

// 				{/* ==============circle=========== */}
// 				<motion.div
// 					className={`absolute top-0 left-0 w-20 h-20 rounded-full bg-red-500`}
// 					variants={variants}
// 					animate='main'
// 					transition={{
// 						x: {
// 							duration: 0.3,
// 							ease: 'linear',
// 							repeat: 0,
// 							type: 'spring',
// 							stiffness: 80,
// 						},
// 						y: {
// 							duration: 0.3,
// 							ease: 'linear',
// 							repeat: 0,
// 							type: 'spring',
// 							stiffness: 80,
// 						},
// 						default: {
// 							duration: 2.5,
// 							repeat: Infinity,
// 						},
// 					}}
// 				/>
// 				<motion.div
// 					className={`absolute 
// 						top-0 left-0 
// 						w-20 h-20 
// 						before:rounded-full
// 						overflow-hidden
// 						bg-transparent
// 						before:content-[''] 
// 						before:absolute 
// 						before:shadow-[-40px_40px_0px_10px_rgba(239,68,68,1)] 
// 						before:w-full
// 						before:h-full
// 						before:bottom-0
// 						`}
// 					variants={variants}
// 					animate='top'
// 					transition={{
// 						x: {
// 							duration: 0.3,
// 							ease: 'linear',
// 							repeat: 0,
// 							type: 'spring',
// 							stiffness: 80,
// 						},
// 						y: {
// 							duration: 0.3,
// 							ease: 'linear',
// 							repeat: 0,
// 							type: 'spring',
// 							stiffness: 80,
// 						},
// 						default: {
// 							duration: 2.5,
// 							repeat: Infinity,
// 						},
// 					}}
// 				/>
// 				<motion.div
// 					className={`absolute 
// 						top-0 left-0 
// 						w-20 h-20 
// 						before:rounded-full
// 						overflow-hidden
// 						bg-transparent
// 						before:content-[''] 
// 						before:absolute 
// 						before:shadow-[-40px_-40px_0px_10px_rgba(239,68,68,1)] 
// 						before:w-full
// 						before:h-full
// 						before:bottom-0
// 						`}
// 					variants={variants}
// 					animate='bottom'
// 					transition={{
// 						x: {
// 							duration: 0.3,
// 							ease: 'linear',
// 							repeat: 0,
// 							type: 'spring',
// 							stiffness: 80,
// 						},
// 						y: {
// 							duration: 0.3,
// 							ease: 'linear',
// 							repeat: 0,
// 							type: 'spring',
// 							stiffness: 80,
// 						},
// 						default: {
// 							duration: 2.5,
// 							repeat: Infinity,
// 						},
// 					}}
// 				/>
// 			</div>
// 		</div>
// 	);
// };

// export default TestPage;
