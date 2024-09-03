'use client';
import { usePathname } from 'next/navigation';

import HangerIcon from '@/assets/icons/phoneActionBar/hanger';
import ShoppingCartIcon from '@/assets/icons/phoneActionBar/shoppingCart';
import BlackFullHeartIcon from '@/assets/icons/phoneActionBar/blackFullHeartIcon';

import { HeaderActionType } from '../headerActions/headerActionsType';
import HomeIcon from '@/assets/icons/phoneActionBar/homeIcon';
import Link from 'next/link';
import { motion } from 'framer-motion';

const actions: HeaderActionType[] = [
	{
		title: 'home',
		linkSrc: '/sewingKits',
		icon: <HomeIcon />,
	},
	{
		title: 'outfitBuilder',
		linkSrc: '/outfitBuilder',
		icon: <HangerIcon />,
	},
	{
		title: 'favorites',
		linkSrc: '/favorites',
		icon: <BlackFullHeartIcon />,
	},
	{
		title: 'shoppingCart',
		linkSrc: '/shoppingCart',
		icon: <ShoppingCartIcon />,
	},
];

const PhoneHeader: React.FC = () => {
	const pathName = usePathname();

	return (
		<header className='fixed bottom-0 z-50 w-full bg-backgroundMain py-3 flex justify-between px-6 rounded-t-3xl items-center shadow-md'>
			{actions.map((action) => (
				<>
					<Link
						href={action.linkSrc}
						className='px-3 relative aspect-square flex justify-center items-center w-10'
					>
						{action.linkSrc === pathName && (
							<motion.div
								className='absolute w-20 aspect-square bg-backgroundMain -z-1 rounded-full -left-3 mb-20 -top-11'
								layoutId='chosenActionBg'
							>
								<div className='bg-[#FF6767] rounded-full absolute bottom-2 w-14 left-3 aspect-square' />
							</motion.div>
						)}
						<motion.div
							className={`aspect-square flex items-center justify-center`}
							animate={action.linkSrc === pathName ? { y: -20, x: 8 } : { x: 0, y: 0 }}
						>
							{action.icon ?? action.title}
						</motion.div>
					</Link>
				</>
			))}
		</header>
	);
};

export default PhoneHeader;
