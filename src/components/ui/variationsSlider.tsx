'use client';

import * as React from 'react';
import * as SliderPrimitive from '@radix-ui/react-slider';

import { cn } from '@/lib/utils';

const Slider = React.forwardRef<
	React.ElementRef<typeof SliderPrimitive.Root>,
	React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root>
>(({ className, ...props }, ref) => {
	// Calculate steps based on min, max and step props
	const min = props.min || 0;
	const max = props.max || 100;
	const step = props.step || 1;

	// Generate step positions for dots
	const steps = [];
	if (props.step && props.step > 0) {
		for (let i = min; i <= max; i += step) {
			steps.push(i);
		}
	}

	return (
		<SliderPrimitive.Root
			ref={ref}
			className={cn(
				'relative flex w-full touch-none select-none items-center',
				className
			)}
			{...props}
		>
			<SliderPrimitive.Track className='relative h-2 w-full grow overflow-hidden rounded-full bg-secondaryColor'>
				{steps.length > 0 && (
					<div className='absolute inset-0 flex items-center justify-between px-2'>
						{steps.map((_, index: number) => (
							<div
								key={index}
								className='h-1 w-1 rounded-full bg-primaryColor'
								style={{ marginLeft: index === 0 ? 0 : -2 }}
							/>
						))}
					</div>
				)}
			</SliderPrimitive.Track>

			<SliderPrimitive.Thumb className='block h-5 w-5 rounded-b-full rounded-tr-full rotate-45 border-2 border-primaryColor bg-background ring-offset-background transition-colors mt-12  focus-visible:outline-none focus-visible:bg-primaryColor focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50' />
		</SliderPrimitive.Root>
	);
});
Slider.displayName = SliderPrimitive.Root.displayName;

export { Slider };
