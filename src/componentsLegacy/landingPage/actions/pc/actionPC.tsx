'use client';
import Link from 'next/link';
import { useState } from 'react';
import { motion, Variants } from 'framer-motion';

import { cn } from '@/lib/utils';
import AnimatedSvg from '@/components/testPage/testAnimation2';
import { ShapeShiftInfo } from '@/components/testPage/testPage';

interface Props {
	paths: string[];
	href: string;
	className?: string;
	viewBox: string;
	label: string;
	labelClass: string;
	svgSecondLabel?: { svg: React.ReactElement; href: string };
	imgSrc: string;
	customKey?: string;
}

enum animationState {
	APPEAR,
	HOVER,
	HOVER_LEAVE,
}

const dropUpVariants: Variants = {
	hidden: {
		y: '-5vw',
		opacity: 0,
	},
	visible: {
		y: 0,
		opacity: 1,
		transition: {
			type: 'spring',
			stiffness: 200,
			mass: 0.5,
		},
	},
};

const ActionPC: React.FC<Props> = ({ label, paths, labelClass, href, svgSecondLabel, className, viewBox, imgSrc, customKey }) => {
	const [actionState, setActionState] = useState<animationState>(animationState.APPEAR);

	const exploreHover: ShapeShiftInfo[] = [{ path: paths[1], duration: 0.5 }, { path: paths[2] }];
	const exploreHoverLeave: ShapeShiftInfo[] = [{ path: paths[2], duration: 0.5 }, { path: paths[1] }];

	const exploreAppear: ShapeShiftInfo[] = [{ path: paths[0], duration: 0.7, ease: 'easeOut' }, { path: paths[1] }];

	const animateExplorePaths = (): ShapeShiftInfo[] => {
		if (actionState === animationState.HOVER) {
			return exploreHover;
		} else if (actionState === animationState.HOVER_LEAVE) {
			return exploreHoverLeave;
		}
		return exploreAppear;
	};

	return (
		<motion.div variants={dropUpVariants}>
			<Link
				href={href}
				className='relative'
				onMouseEnter={() => setActionState(animationState.HOVER)}
				onMouseLeave={() => setActionState(animationState.HOVER_LEAVE)}
			>
				<AnimatedSvg
					imgSrc={imgSrc}
					className={cn('w-[30rem]', className)}
					paths={animateExplorePaths()}
					viewBox={viewBox}
					customKey={customKey}
				/>
				<span
					className={cn(
						'absolute rounded-full w-48 p-3 font-secondary text-2xl flex items-center justify-center text-center whitespace-pre buttonHover drop-shadow-2xl-white',
						labelClass,
						actionState === animationState.HOVER
							? 'brightness-90 shadow-inner -hue-rotate-15 scale-110 ease-in duration-300'
							: 'brightness-100 shadow-none -hue-rotate-0'
					)}
				>
					{label}
				</span>
			</Link>
			{!!svgSecondLabel && (
				<Link href={svgSecondLabel.href}>
					<div
						className={cn(
							'transition-all',
							actionState === animationState.HOVER
								? 'brightness-90 shadow-inner -hue-rotate-15 scale-110 ease-in duration-300'
								: 'brightness-100 shadow-none -hue-rotate-0 scale-100'
						)}
					>
						{svgSecondLabel.svg}
					</div>
				</Link>
			)}
		</motion.div>
	);
};

export default ActionPC;
