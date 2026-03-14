import { Dispatch, SetStateAction } from 'react';

import { cn } from '@/lib/utils';
import { Item } from '@/models/interfaces/dbInterfaces/item';
import { ParseColorSwatchToClass } from '@/models/enums/colors';

interface Props {
	item: Item;
	setDisplayedItem: Dispatch<SetStateAction<Item>>;
	isSelected: boolean;
	onClick?: () => void;
	className?: string;
}

const CardColor: React.FC<Props> = ({
	item,
	setDisplayedItem,
	isSelected,
	onClick,
	className,
}) => {
	const handleClick = () => {
		setDisplayedItem(item);
		onClick && onClick();
	};

	return (
		<button
			className={cn(
				ParseColorSwatchToClass[item.color],
				'size-[10vw] rounded-full colorSwatchHover aspect-square pc:size-12',
				'laptop:size-[5vw] pc:size-[3.5vw]',
				isSelected && 'colorSwatchSelected',
				className,
			)}
			onClick={handleClick}
		/>
	);
};

export default CardColor;
