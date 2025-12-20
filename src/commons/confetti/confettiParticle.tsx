'use client';
import { motion } from 'framer-motion';

interface Props {
	color: string;
}

const ConfettiParticle: React.FC<Props> = ({ color }) => {
	const angle = Math.random() * Math.PI * 2;
	const distance = Math.random() * 60 + 40;
	const x = Math.cos(angle) * distance;
	const y = Math.sin(angle) * distance;

	return (
		<motion.div
			className='absolute h-[6px] w-[6px] rounded-full'
			style={{ backgroundColor: color }}
			initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
			animate={{
				x: x,
				y: y,
				scale: 0,
				opacity: 0,
				rotate: Math.random() * 360,
			}}
			transition={{ duration: 1, ease: 'easeOut' }}
		/>
	);
};

export default ConfettiParticle;
