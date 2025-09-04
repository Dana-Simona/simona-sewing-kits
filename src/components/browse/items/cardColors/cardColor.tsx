import { Dispatch, SetStateAction } from 'react';

import {
	SewingKitItem,
	SewingKitItemParser,
} from '@/models/interfaces/dbInterfaces/sewingKitItem';
import { cn } from '@/lib/utils';
import { ParseColorSwatchToClass } from '@/models/enums/colors';

interface Props {
	kit: SewingKitItem;
	setDisplayedKit: Dispatch<SetStateAction<SewingKitItem>>;
	isSelected: boolean;
	onClick?: () => void;
}

const CardColor: React.FC<Props> = ({
	kit,
	setDisplayedKit,
	isSelected,
	onClick,
}) => {
	const handleClick = () => {
		setDisplayedKit(kit);
		onClick && onClick();
	};

	return (
		<button
			className={cn(
				`${ParseColorSwatchToClass[kit.color]}`,
				'size-10 rounded-full colorSwatchHover aspect-square pc:size-16',
				isSelected && 'colorSwatchSelected'
			)}
			style={{
				backgroundColor: kit[SewingKitItemParser.CUSTOM_HEX],
			}}
			onClick={handleClick}
		/>
	);
};

export default CardColor;
