import { ChevronLeft, ChevronRight } from 'lucide-react';

import { cn } from '@/lib/utils';

interface Props {
	right?: boolean;
	onClick: () => void;
}

const CarouselButton: React.FC<Props> = ({ right, onClick }) => {
	return (
		<button
			className={cn(
				'rounded-full bg-[#2C2C2C] flex aspect-square h-7 text-white justify-center items-center absolute hover:scale-110 transition-transform',
				right ? ' -right-2 pl-[1px]' : '-left-2 pr-[2px]'
			)}
			onClick={onClick}
		>
			{right ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
		</button>
	);
};

export default CarouselButton;
