'use client';

import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';
import * as TogglePrimitive from '@radix-ui/react-toggle';

const toggleVariants = cva(
	'inline-flex items-center justify-center rounded-md text-sm font-medium -offset-background transition-colors hover:scale-105 focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50',
	{
		variants: {
			variant: {
				default: 'bg-transparent',
				secondary:
					'bg-secondary-color text-text-color font-secondary rounded-2xl data-[state=on]:bg-primary-color data-[state=on]:text-accent-text-color [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 gap-2 data-[state=on]:drop-shadow-glow-xl data-[state=on]:text-outline-glow hover:bg-primary-color ',
			},
			size: {
				default: 'h-10 px-3 min-w-10',
				sm: 'h-9 px-2.5 min-w-9',
				lg: 'h-11 px-5 min-w-11',
			},
		},
		defaultVariants: {
			variant: 'default',
			size: 'default',
		},
	}
);

const Toggle = React.forwardRef<
	React.ElementRef<typeof TogglePrimitive.Root>,
	React.ComponentPropsWithoutRef<typeof TogglePrimitive.Root> &
		VariantProps<typeof toggleVariants>
>(({ className, variant, size, ...props }, ref) => (
	<TogglePrimitive.Root
		ref={ref}
		className={cn(toggleVariants({ variant, size, className }))}
		{...props}
	/>
));

Toggle.displayName = TogglePrimitive.Root.displayName;

export { Toggle, toggleVariants };
