'use client';
import { motion, Variants } from 'framer-motion';

const dropShadow = 'drop-shadow-[-5px_-5px_0px_rgba(255,255,255,1)]';

const modelVariants: Variants = {
	cameraMovement: {
		y: [0, -3, 3, -2, 4, 0],
		x: [0, 5, -5, 2, 0],
		rotate: [0, 1, -1, 0],
		scale: [1, 1.03, 1, 1.01, 0.98],
		filter: [
			dropShadow + ' blur(0px)',
			dropShadow + ' blur(0px)',
			dropShadow + ' blur(5px)',
			dropShadow + ' blur(0px)',
			dropShadow + ' blur(0px)',
			dropShadow + ' blur(0px)',
			dropShadow + ' blur(2px)',
		],
		transition: {
			duration: 8,
			ease: 'easeInOut',
			repeat: Infinity,
			repeatType: 'mirror',
		},
	},
};

const AnimatedModel: React.FC = () => {
	return (
		<div className='absolute top-0 z-20 h-screen w-full flex justify-center'>
			<motion.img
				src='/landingPage/model1.png'
				className='h-full object-cover drop-shadow-[-5px_-5px_0px_rgba(255,255,255,1)]'
				variants={modelVariants}
				animate='cameraMovement'
			/>
		</div>
	);
};

export default AnimatedModel;
