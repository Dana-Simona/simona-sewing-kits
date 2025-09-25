'use client';

import { Dispatch, SetStateAction } from 'react';
import { Layer } from '@/models/interfaces/layer';
import { Slider } from '@/components/ui/customVariationsSlider';
import { cn } from '@/lib/utils';
import { useVariationsSlider } from './useVariationsSlider';

interface Props {
	activeLayer: Layer | undefined;
	setLayers: Dispatch<SetStateAction<Layer[]>>;
	setActiveLayer: Dispatch<SetStateAction<Layer | undefined>>;
	isAdmin?: boolean;
	className?: string;
}

const VariationsSlider: React.FC<Props> = ({
	activeLayer,
	setLayers,
	setActiveLayer,
	isAdmin,
	className,
}) => {
	const { data, currentStep, handleChange } = useVariationsSlider({
		activeLayer,
		setLayers,
		setActiveLayer,
	});

	return (
		<div
			className={cn(
				isAdmin ? 'w-full' : 'absolute w-44 top-10 left-10 z-50',
				className
			)}
		>
			{data.length > 1 && (
				<Slider
					max={data.length - 1}
					onValueChange={handleChange}
					step={1}
					value={[currentStep]}
					isAdmin={isAdmin}
					// variations={data}
				/>
			)}
		</div>
	);
};

export default VariationsSlider;
