'use client';
import { isEqual } from 'lodash';
import { Dispatch, PropsWithChildren, SetStateAction } from 'react';

import CircledItems from '@/commons/circledItems/circledItems';
import {
	Item,
	ItemParser,
} from '@/models/interfaces/dbInterfaces/item';

import CardColor from '../browse/items/cardColors/cardColor';
import DecorativeSpinningCircles from './decorativeSpinningCircles';

interface Props {
	items: Item[];
	setShownImageSrc: Dispatch<SetStateAction<string>>;
	selectedItems: Item;
	setSelectedItems: Dispatch<SetStateAction<Item>>;
	layout: 'circleDeco' | 'plain';
	itemClassName?: string;
}

const ViewColors: React.FC<Props & PropsWithChildren> = ({
	children,
	items,
	setShownImageSrc,
	selectedItems,
	setSelectedItems,
	layout,
	itemClassName,
}) => {
	const colorElement = (item: Item) => {
		return (
			<CardColor
				key={item[ItemParser.ID]}
				isSelected={isEqual(selectedItems, item)}
				item={item}
				setDisplayedItem={setSelectedItems}
				onClick={() => setShownImageSrc(item[ItemParser.SRC])}
				className={itemClassName}
			/>
		);
	};

	const startRadius = -25 * items.length + 80;

	return (
		<>
			{layout === 'circleDeco' && (
				<div className='grid grid-cols-4 relative items-center'>
					<DecorativeSpinningCircles />
					<div className='h-full z-10 col-span-3'>{children}</div>
					<div className='w-8/10 absolute right-0 h-full justify-center items-center flex z-20'>
						<CircledItems
							items={items}
							element={colorElement}
							radius={'300%'}
							startDegree={startRadius}
							endDegree={62}
							containerClassName='absolute'
						/>
					</div>
				</div>
			)}
			{layout === 'plain' && (
				<div className='flex w-full justify-center gap-4'>
					{items.map((item) => (
						<div key={item[ItemParser.ID]}>
							{colorElement(item)}
						</div>
					))}
				</div>
			)}
		</>
	);
};

export default ViewColors;
