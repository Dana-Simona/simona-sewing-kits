'use client';
import { useEffect, useState } from 'react';
import { motion, Variants } from 'framer-motion';

import { cn } from '@/lib/utils';

import MainTitle from './mainTitle';

const MAIN_TITLE = 'SIMONA';

interface Props {
	foreground?: boolean;
}

const scrollVariants: Variants = {
	scroll: {
		y: ['0%', '-50%'],
		transition: {
			duration: 70,
			ease: 'linear',
			repeat: Infinity,
			repeatType: 'loop',
		},
	},
};

const TitleBackground: React.FC<Props> = ({ foreground }) => {
	const numOfTitles = 8;
	const [mainTitleIndex, setMainTitleIndex] = useState<number>(2);

	useEffect(() => {
		const keepTitleInTheMiddle = setInterval(() => {
			setMainTitleIndex((prev) =>
				prev != numOfTitles - 1 ? prev + 1 : 0
			);
		}, 16000);

		return () => clearInterval(keepTitleInTheMiddle);
	}, []);

	return (
		<motion.div
			className={cn(
				'flex flex-col absolute top-0 left-0 font-main w-full text-[21vw]',
				'leading-normal text-[#610B21] select-none',
				'tablet:text-[15vw] tablet:leading-[15rem]',
				foreground ? 'z-30 text-transparent' : 'z-10'
			)}
			variants={scrollVariants}
			animate='scroll'
		>
			{[...Array(numOfTitles).keys()].map((index) =>
				index === mainTitleIndex ? (
					<MainTitle
						key={index}
						foreground={foreground}
					/>
				) : (
					<span key={index}>{MAIN_TITLE}</span>
				)
			)}
		</motion.div>
	);
};

export default TitleBackground;
