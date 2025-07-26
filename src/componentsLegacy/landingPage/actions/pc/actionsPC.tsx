'use client';
import { motion } from 'framer-motion';

import { URL_freePatterns, URL_sewingKits } from '@/models/utils/urlPaths';

import ActionPC from './actionPC';
import OutfitAction from './outfitAction';
import { exploreMorePaths, FreeSewingPatternsPaths } from '../../../../models/paths/landingPagePaths';

const EXPLORE = 'Explore more';
const FREE_PATTERNS = 'Free sewing\npatterns';

const containerVariants = {
	hidden: {
		opacity: 0,
	},
	visible: {
		opacity: 1,
		transition: {
			delayChildren: 0,
			staggerChildren: 0.3,
		},
	},
};

const ActionsPC: React.FC = () => {
	return (
		<motion.div
			variants={containerVariants}
			initial='hidden'
			animate='visible'
			className='tablet:w-full laptop:w-auto'
		>
			<div className='flex gap-0 items-center p-0 tablet:pl-16 laptop:gap-5 origin-top-left'>
				<div className='flex flex-col gap-10'>
					<ActionPC
						imgSrc='/placeholders/outfitPic2.jpg'
						href={URL_sewingKits}
						label={EXPLORE}
						labelClass='-right-36 top-24'
						viewBox='337 216'
						paths={exploreMorePaths}
					/>
					<ActionPC
						imgSrc='/placeholders/freeSewingPatternsLanding.png'
						href={URL_freePatterns}
						label={FREE_PATTERNS}
						labelClass='bottom-0 left-5 w-72 h-28 rounded-[4rem]'
						viewBox='347 216'
						paths={FreeSewingPatternsPaths}
					/>
				</div>
				<div>
					<OutfitAction customKey='laptop' />
				</div>
			</div>
		</motion.div>
	);
};

export default ActionsPC;
