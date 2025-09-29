'use client';
import * as React from 'react';

import { cn } from '@/lib/utils';
import * as SliderPrimitive from '@radix-ui/react-slider';
import {
	OutfitVariations,
	OutfitVariationsParser,
} from '@/models/interfaces/dbInterfaces/outfitVariations';

interface VariationsSliderProps {
	isAdmin?: boolean;
	variations?: OutfitVariations[];
	min?: number;
	max?: number;
	step?: number;
	defaultValue?: number[];
	value?: number[];
	onValueChange?: (value: number[]) => void;
}

const Slider = React.forwardRef<
	React.ElementRef<typeof SliderPrimitive.Root>,
	React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root> &
		VariationsSliderProps
>(({ className, isAdmin, variations = [], ...props }, ref) => {
	// Calculate min, max, and step from variations if not provided in props
	const calculatedMin = props.min ?? (variations.length > 0 ? 0 : 0);
	const calculatedMax =
		props.max ?? (variations.length > 0 ? variations.length - 1 : 100);
	const calculatedStep = props.step ?? 1;

	// Generate steps based on variations or calculated range
	const steps = React.useMemo(() => {
		if (variations.length > 0) {
			return variations.map((_, index) => index);
		}

		const stepArray = [];
		if (calculatedStep > 0) {
			for (
				let i = calculatedMin;
				i <= calculatedMax;
				i += calculatedStep
			) {
				stepArray.push(i);
			}
		}
		return stepArray;
	}, [variations, calculatedMin, calculatedMax, calculatedStep]);

	return (
		<div className='relative w-full'>
			<SliderPrimitive.Root
				ref={ref}
				className={cn(
					'relative flex w-full touch-none select-none items-center',
					className
				)}
				min={calculatedMin}
				max={calculatedMax}
				step={calculatedStep}
				{...props}
			>
				<SliderPrimitive.Track className='relative h-2 w-full grow overflow-hidden rounded-full bg-secondary-color'>
					{steps.length > 0 && (
						<div className='absolute inset-0 flex items-center justify-between px-2'>
							{steps.map((stepValue, index) => (
								<div
									key={
										variations.length > 0
											? variations[stepValue]?.id ||
											  stepValue
											: stepValue
									}
									className='h-1 w-1 rounded-full bg-primary-color'
									style={{ marginLeft: index === 0 ? 0 : -2 }}
								/>
							))}
						</div>
					)}
				</SliderPrimitive.Track>

				<SliderPrimitive.Thumb className='block h-5 w-5 rounded-b-full rounded-tr-full rotate-45 border-2 border-primary-color bg-background ring-offset-background transition-colors mt-12 focus-visible:outline-hidden focus-visible:bg-primary-color focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50' />
			</SliderPrimitive.Root>

			{isAdmin && variations.length > 0 && (
				<div className='flex justify-between items-start mt-8 px-2'>
					{variations.map((variation) => (
						<div
							key={variation[OutfitVariationsParser.ID]}
							className='flex flex-col items-center'
						>
							<div className='w-12 h-12 mb-2 flex items-center justify-center'>
								<img
									src={
										variation[
											OutfitVariationsParser.PNG_SRC
										]
									}
									alt={`Outfit variation ${
										variation[OutfitVariationsParser.ID]
									}`}
									className='max-w-full max-h-full object-contain'
								/>
							</div>

							<span className='text-xs text-muted-foreground'>
								{variation[OutfitVariationsParser.ID]}
							</span>
						</div>
					))}
				</div>
			)}

			{isAdmin && variations.length === 0 && (
				<div className='flex justify-between items-start mt-8 px-2'>
					{steps.map((stepValue, index) => (
						<div
							key={stepValue}
							className='flex flex-col items-center'
						>
							<div className='w-12 h-12 mb-2 flex items-center justify-center bg-gray-200 rounded'>
								{/* Placeholder for when no variations are provided */}
								<span className='text-xs'>{stepValue}</span>
							</div>

							<span className='text-xs text-muted-foreground'>
								{stepValue}
							</span>
						</div>
					))}
				</div>
			)}
		</div>
	);
});
Slider.displayName = SliderPrimitive.Root.displayName;

export { Slider };
