'use client';
import { motion } from 'framer-motion';

interface Props {
	shownImageSrc: string;
}
const ViewPicture: React.FC<Props> = ({ shownImageSrc }) => {
	return (
		<div className='w-full'>
			{shownImageSrc && (
				<motion.img
					src={shownImageSrc}
					layoutId={shownImageSrc} //TODO: fix transition animation
					className='shadow-2xl card'
				/>
			)}
		</div>
	);
};

export default ViewPicture;
