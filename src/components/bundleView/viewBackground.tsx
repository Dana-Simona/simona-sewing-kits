'use client';

import { AnimatePresence, motion, Variants } from 'framer-motion';

interface Props {
	shownImageSrc: string;
}

const ViewBackground: React.FC<Props> = ({ shownImageSrc }) => {
	const variants: Variants = {
		fade: { opacity: 0 },
		shown: { opacity: 0.2 },
	};

	return (
		<AnimatePresence>
			<motion.div
				className='-z-10 absolute blur-xl '
				key={shownImageSrc}
				variants={variants}
				initial='fade'
				animate='shown'
				exit='fade'
			>
				{shownImageSrc && (
					<img
						src={shownImageSrc}
						className='shadow-2xl card'
					/>
				)}
			</motion.div>
		</AnimatePresence>
	);
};

export default ViewBackground;
