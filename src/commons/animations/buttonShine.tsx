'use client';
import { HTMLMotionProps, motion } from 'framer-motion';
import { Button, type ButtonProps } from '@/components/ui/button';
import React from 'react';
import { cn } from '@/lib/utils';

const MotionButton = motion(Button);
type ButtonShineProps = ButtonProps & HTMLMotionProps<'button'>;

const buttonVariants = {
	rest: {},
	hover: {},
};

const shineVariants = {
	rest: { opacity: 0, x: '-100%', rotate: 0 },
	hover: { opacity: [0, 1, 0], x: '100%', rotate: -45 },
};

const ButtonShine = React.forwardRef<HTMLButtonElement, ButtonShineProps>(
	({ children, ...props }, ref) => {
		return (
			<MotionButton
				initial='rest'
				whileHover='hover'
				animate='rest'
				variants={buttonVariants}
				{...props}
                className={cn(props.className,'relative flex overflow-clip')}
			>
				{children}
				<motion.div
					className='absolute bg-pink-100 w-full h-5 blur-lg '
                    transition={{ duration: 0.6 }}
					variants={shineVariants}
				/>
			</MotionButton>
		);
	},
);

export default ButtonShine;
