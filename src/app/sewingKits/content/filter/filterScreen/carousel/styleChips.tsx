import { cn } from '@/lib/utils';
import { Dispatch, SetStateAction } from 'react';

interface Props {
	styleName: string;
	isSelected: boolean;
	setIsSelected: Dispatch<SetStateAction<boolean>>;
}

const StyleChips: React.FC<Props> = ({ styleName, isSelected, setIsSelected }) => {
	return (
		<div
			className={cn(
				'bg-unselected w-10/12 py-1 flex justify-center items-center rounded-full overflow-hidden hover:scale-105 transition-all',
				isSelected && 'ring-2 ring-selectBlue bg-selectSecondary text-white font-bold tracking-wider'
			)}
			onClick={() => setIsSelected((prev) => !prev)}
		>
			{styleName}
		</div>
	);
};

export default StyleChips;
