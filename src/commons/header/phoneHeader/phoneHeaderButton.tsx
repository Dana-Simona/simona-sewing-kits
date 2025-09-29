'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { usePathname } from 'next/navigation';

import { HeaderActionType } from '../headerActions/headerActionsType';

interface Props {
	action: HeaderActionType;
}

const PhoneHeaderButton: React.FC<Props> = ({ action }) => {
	const pathName = usePathname();

	return (
		<Link href={action.linkSrc} className='px-3 relative aspect-square flex justify-center items-center w-10'>
			{action.linkSrc === pathName && (
				<motion.div
					className='absolute w-20 aspect-square bg-background-main -z-1 rounded-full -left-5 mb-20 -top-11'
					layoutId='chosenActionBg'
				>
					<div className='bg-[#FF6767] rounded-full absolute bottom-2 w-14 left-3 aspect-square' />
				</motion.div>
			)}
			<motion.div
				className={`aspect-square flex items-center justify-center`}
				animate={action.linkSrc === pathName ? { y: -20 } : { x: 0, y: 0 }}
			>
				{action.icon ?? action.title}
			</motion.div>
		</Link>
	);
};

export default PhoneHeaderButton;
