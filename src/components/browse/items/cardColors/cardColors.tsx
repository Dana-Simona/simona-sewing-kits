import { Dispatch, SetStateAction } from 'react';

import {
	Item,
	ItemParser,
} from '@/models/interfaces/dbInterfaces/item';

import CardColor from './cardColor';

interface Props {
	allItemsInBundle: Item[];
	displayedItem: Item | undefined;
	setDisplayedItem: Dispatch<SetStateAction<Item>>;
}

const CardColors: React.FC<Props> = ({
	allItemsInBundle,
	displayedItem,
	setDisplayedItem,
}) => {
	return (
		<div className='flex gap-5 w-full items-center justify-center'>
			{allItemsInBundle.map((item) => (
				<CardColor
					item={item}
					setDisplayedItem={setDisplayedItem}
					isSelected={
						displayedItem?.[ItemParser.ID] ===
						item?.[ItemParser.ID]
					}
					key={item[ItemParser.ID]}
				/>
			))}
		</div>
	);
};

export default CardColors;
