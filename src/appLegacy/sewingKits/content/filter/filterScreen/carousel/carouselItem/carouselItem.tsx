import { Dispatch, SetStateAction } from 'react';

import StyleChips from '../styleChips';
import { StyleItem } from '../walkAnimationIntervals';

interface Props {
	style: StyleItem;
	selectedStyles: StyleItem[];
	setSelectedStyles: Dispatch<SetStateAction<StyleItem[]>>;
}

const CarouselItem: React.FC<Props> = ({ style, selectedStyles, setSelectedStyles }) => {
	const setSelection = (style: StyleItem) => {
		setSelectedStyles((prev) =>
			prev.some((selected) => selected === style)
				? prev.filter((selected) => selected !== style)
				: [...prev, style]
		);
	};

	return (
		<div key={style.src} className='flex flex-col items-center'>
			<img src={style.src} className='h-full object-cover max-w-[30vw]' />
			<StyleChips
				styleName={style.name}
				isSelected={selectedStyles.some((selected) => selected === style)}
				setIsSelected={() => setSelection(style)}
			/>
		</div>
	);
};

export default CarouselItem;
