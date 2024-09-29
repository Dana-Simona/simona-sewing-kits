'use client';

import { cn } from '@/lib/utils';
import { useState } from 'react';

interface Props {
	typeName: string;
}

const GarmentTypesChips: React.FC<Props> = ({ typeName }) => {
	const [isSelected, setIsSelected] = useState<boolean>(false);
	return (
		<button
			className={cn(
				'bg-[url("/placeholders/outfitPic1.jpg")] aspect-square w-20 flex justify-center items-center rounded-xl overflow-hidden hover:scale-105 transition-transform',
				isSelected
					? 'ring-2 ring-selectBlue shadow-[inset_0_0_0_50px_rgba(189,152,255,0.6)] '
					: 'shadow-[inset_0_0_0_50px_rgba(57,19,7,0.5)] transition-all'
			)}
			onClick={() => setIsSelected((prev) => !prev)}
		>
			<span className='text-white text-lg'>{typeName}</span>
		</button>
	);
};

export default GarmentTypesChips;
