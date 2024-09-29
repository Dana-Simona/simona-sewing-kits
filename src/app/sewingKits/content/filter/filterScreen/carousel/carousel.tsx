'use client';
import { useState } from 'react';

import { StyleItem, styleItems } from './walkAnimationIntervals';
import CarouselButton from './carouselButton';
import StyleChips from './styleChips';

const Carousel: React.FC = () => {
	const numOfVisibleItems = 3;
	const startingItems = styleItems.slice(0, numOfVisibleItems);

	const [currentItemsShowing, setCurrentItemsShowing] = useState<StyleItem[]>(startingItems);
	const [selectedStyles, setSelectedStyles] = useState<string[]>([]);

	const setSelection = (styleName: string) => {
		setSelectedStyles((prev) =>
			prev.some((selected) => selected === styleName)
				? prev.filter((selected) => selected !== styleName)
				: [...prev, styleName]
		);
	};

	const onClickRight = () => {
		const nextItemsStartIndex: number =
			styleItems.findIndex((item) => item?.src === currentItemsShowing[numOfVisibleItems - 1]?.src) + 1;

		const rotationOfItemsUntilTheEnd = styleItems.slice(nextItemsStartIndex, styleItems.length);
		const rotationOfItemsFromTheStart = styleItems.slice(0, nextItemsStartIndex);
		const rotationOfAllTheItems = [...rotationOfItemsUntilTheEnd, ...rotationOfItemsFromTheStart];

		setCurrentItemsShowing(rotationOfAllTheItems.slice(0, numOfVisibleItems));
	};

	return (
		<div className='flex justify-center items-center w-full '>
			<CarouselButton onClick={onClickRight} />
			<div className='flex justify-between mt-5'>
				{currentItemsShowing.map((style) => (
					<div key={style.src} className='flex flex-col items-center'>
						<img src={style.src} className='w-full' />
						<StyleChips
							styleName={style.name}
							isSelected={selectedStyles.some((selected) => selected === style.name)}
							setIsSelected={() => setSelection(style.name)}
						/>
					</div>
				))}
			</div>
			<CarouselButton right onClick={onClickRight} />
		</div>
	);
};

export default Carousel;
