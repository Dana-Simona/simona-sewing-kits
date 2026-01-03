import { Dispatch, SetStateAction } from 'react';

import { cn } from '@/lib/utils';
import { ParseColorSwatchToClass } from '@/models/enums/colors';
import {
	SewingKitItem,
	SewingKitItemParser,
} from '@/models/interfaces/dbInterfaces/sewingKitItem';

interface Props {
	kit: SewingKitItem;
	setDisplayedKit: Dispatch<SetStateAction<SewingKitItem>>;
	isSelected: boolean;
	onClick?: () => void;
	className?: string;
}

const CardColor: React.FC<Props> = ({
	kit,
	setDisplayedKit,
	isSelected,
	onClick,
	className,
}) => {
	const handleClick = () => {
		setDisplayedKit(kit);
		onClick && onClick();
	};

	return (
		<button
			className={cn(
				ParseColorSwatchToClass[kit.color],
				'size-[10vw] rounded-full colorSwatchHover aspect-square pc:size-12 transition-shadow',
				'laptop:size-[5vw]',
				isSelected && 'colorSwatchSelected',
				className
			)}
			style={{
				backgroundColor: kit[SewingKitItemParser.CUSTOM_HEX],
			}}
			onClick={handleClick}
		/>
	);
};

export default CardColor;
