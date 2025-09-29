'use client';
import { motion, Variants } from 'framer-motion';
import { cn } from '@/lib/utils';

const MAIN_TITLE = 'SIMONA';

const neonSignAnimation: Variants = {
	turnOnSign: {
		color: [
			'#610B21',
			'#fff',
			'#fff',
			'#fff',
			'#fff',
			'#fff',
			'#fff',
			'#fff',
			'#fff',
			'#fff',
			'#fff',
			'#610B21',
		],
		transition: { duration: 16, ease: 'linear' },
	},
	foreground: {
		opacity: [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
		transition: { duration: 16, ease: 'linear' },
	},
};

interface Props {
	foreground?: boolean;
}

const MainTitle: React.FC<Props> = ({ foreground }) => {
	return (
		<motion.span
			className={cn(
				'text-white',
				foreground && 'text-outline-lite tablet:text-outline relative'
			)}
			variants={neonSignAnimation}
			animate={foreground ? 'foreground' : 'turnOnSign'}
		>
			{MAIN_TITLE}
			{foreground && (
				<span
					className={cn(
						'text-white',
						'text-outline-glow absolute left-0 top-0'
					)}
				>
					{MAIN_TITLE}
				</span>
			)}
		</motion.span>
	);
};

export default MainTitle;
