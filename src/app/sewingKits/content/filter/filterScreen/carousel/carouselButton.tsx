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
				'absolute rounded-full bg-white flex aspect-square h-7 text-black justify-center items-center hover:scale-110 transition-transform ring-blurPink ring-4',
				right ? '-right-14 pl-[1px]' : '-left-14 pr-[2px]'
			)}
			onClick={onClick}
		>
			{right ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
		</button>
	);
};

export default CarouselButton;
