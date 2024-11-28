'use client';
import { useState, useEffect } from 'react';

import CarouselButton from './carouselButton';
import CarouselItem from './carouselItem/carouselItem';
import { StyleItem, styleItems } from './walkAnimationIntervals';
import { ScreenMoreThanLaptop } from '@/models/utils/mediaQuery';

const PHONE_ITEM_COUNT = 3;
const LAPTOP_ITEM_COUNT = 5;

const Carousel: React.FC = () => {
	const isLaptop = ScreenMoreThanLaptop();

	const [itemCount, setItemCount] = useState<number>(isLaptop ? LAPTOP_ITEM_COUNT : PHONE_ITEM_COUNT);

	const startingItems = styleItems.slice(0, itemCount);

	const [selectedStyles, setSelectedStyles] = useState<StyleItem[]>([]);
	const [currentItems, setCurrentItems] = useState<StyleItem[]>(startingItems);
	const [areImagesLoaded, setAreImagesLoaded] = useState(false);

	const preloadImages = () => {
		const promises = styleItems.map(
			(item) =>
				new Promise<void>((resolve) => {
					const img = new Image();
					img.src = item.src;
					img.onload = () => resolve();
					img.onerror = () => resolve();
				})
		);

		Promise.allSettled(promises).then(() => {
			setAreImagesLoaded(true);
		});
	};

	useEffect(() => {
		preloadImages();
	}, []);

	useEffect(() => {
		const newItemCount = isLaptop ? LAPTOP_ITEM_COUNT : PHONE_ITEM_COUNT;
		setItemCount(newItemCount);
		setCurrentItems(styleItems.slice(0, newItemCount));
	}, [isLaptop]);

	const onClickRight = () => {
		if (!areImagesLoaded) return;

		const lastVisibleItemIndex = currentItems[itemCount - 1]?.src;
		const nextStartIndex = styleItems.findIndex((item) => item?.src === lastVisibleItemIndex) + 1;

		const itemsAfterCurrent = styleItems.slice(nextStartIndex, styleItems.length - 1);
		const itemsFromStart = styleItems.slice(0, nextStartIndex);
		const itemsFromStartToCurrent = [...itemsAfterCurrent, ...itemsFromStart];
		const nextBatch = itemsFromStartToCurrent.slice(0, itemCount - 1);
		const allRotatedItems = [...currentItems,...itemsFromStartToCurrent, ...nextBatch];
		
		let rotationIndex = 0;

		const rotateItems = setInterval(() => {
			setCurrentItems(allRotatedItems.slice(rotationIndex, rotationIndex + itemCount));
			rotationIndex++;
			if (rotationIndex + itemCount > allRotatedItems.length) {
				clearInterval(rotateItems);
				rotationIndex = 0;
			}
		}, 100);
	};

	return (
		<div className='relative flex justify-center items-center w-[29rem]'>
			<CarouselButton onClick={onClickRight} />
			<div className='flex justify-between mt-5'>
				{currentItems.map((style) => (
					<CarouselItem
						selectedStyles={selectedStyles}
						setSelectedStyles={setSelectedStyles}
						style={style}
						key={style.src}
					/>
				))}
			</div>
			<CarouselButton right onClick={onClickRight} />
		</div>
	);
};

export default Carousel;
