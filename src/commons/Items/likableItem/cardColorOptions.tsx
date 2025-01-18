import { Dispatch, SetStateAction } from 'react';

import { cn } from '@/lib/utils';
import { ParseColorSwatchToClass } from '@/models/enums/colors';
import { SewingKitItem } from '@/models/interfaces/sewingKitItem';

interface Props {
	itemsByColor: SewingKitItem[];
	defaultColorShowing: SewingKitItem;
	setCurrentColorShowing: Dispatch<SetStateAction<SewingKitItem>>;
	setDefaultColorShowing: Dispatch<SetStateAction<SewingKitItem>>;
}

const CardColorOptions: React.FC<Props> = ({
	itemsByColor,
	setCurrentColorShowing,
	defaultColorShowing,
	setDefaultColorShowing,
}) => {
	return (
		<div className='flex mt-2 w-full tablet:justify-center'>
			{itemsByColor.map((item) => (
				<div
					key={item.id}
					className='w-8 tablet:w-11 p-1'
					onMouseEnter={() => setCurrentColorShowing(item)}
					onMouseLeave={() => setCurrentColorShowing(defaultColorShowing)}
					onClick={() => setDefaultColorShowing(item)}
				>
					<div
						className={cn(
							`${ParseColorSwatchToClass[item.color]}`,
							'aspect-square rounded-full w-full colorSwatchHover',
							item.color === defaultColorShowing?.color ? 'colorSwatchSelected' : ''
						)}
					/>
				</div>
			))}
		</div>
	);
};

export default CardColorOptions;
