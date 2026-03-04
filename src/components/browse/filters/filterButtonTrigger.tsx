'use client';
import { motion, Variants } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

import { DialogTrigger } from '@/components/ui/dialog';
import { useRef } from 'react';
import useIsStuck from '@/models/utils/hooks/useIsStuck';

const FILTER_BY = 'Filter by';

const filterVariants: Variants = {
	initial: {
		x: 0,
		marginRight: '25%'
	},
	stuck: {
		borderBottomRightRadius: 0,
		borderTopRightRadius: 0,
		marginRight: '0%'
	},
};

const FilterButtonTrigger: React.FC = () => {
	const { ref, isSticky } = useIsStuck<HTMLButtonElement>({
		rootMargin: '-121px 0px 0px 0px',
	});

	const animationKey = isSticky ? 'stuck' : 'initial';

	return (
		<DialogTrigger
			className='z-50 w-full flex justify-end sticky top-30 h-0 p-0 bg-transparent'
			ref={ref}
		>
			<motion.div
				className='bg-secondary-color font-secondary text-text-color rounded-full p-5 px-10
                    cursor-pointer w-fit tablet:w-52 -mb-32 h-fit flex justify-evenly items-center 
                    hover:drop-shadow-glow hover:scale-105 transition-shadow'
				variants={filterVariants}
				animate={animationKey}
				initial='initial'
				transition={{ duration: 0.3, ease:'easeOut' }}
			>
				<span className='w-full'>{FILTER_BY}</span>
				<ChevronRight />
			</motion.div>
		</DialogTrigger>
	);
};

export default FilterButtonTrigger;
