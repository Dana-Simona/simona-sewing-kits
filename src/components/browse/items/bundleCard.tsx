import { intersection } from 'lodash';
import { useEffect, useState } from 'react';

import { BasicColors } from '@/models/enums/colors';
import { GarmentStyles } from '@/models/enums/garmentStyles';
import useItemsInBundle from '@/models/utils/db/useItemsInBundle';
import {
	Item,
	ItemParser,
} from '@/models/interfaces/dbInterfaces/item';
import {
	Bundle,
	BundleParser,
} from '@/models/interfaces/dbInterfaces/bundle';

import Card from './card';
import CardTitle from './cardTitle';
import LikeButton from './likeButton';
import CardColors from './cardColors/cardColors';

interface Props {
	bundle: Bundle;
	colors?: boolean;
	filterByColors?: BasicColors[];
	filterByStyles?: GarmentStyles[];
	filterByItemId?: string[];
}

const BundleCard: React.FC<Props> = ({
	bundle,
	filterByColors,
	filterByStyles,
	filterByItemId,
}) => {
	const { data: allItemsInBundle, isLoading } = useItemsInBundle(
		bundle[BundleParser.ID]
	);

	const bundleColors = allItemsInBundle.map(
		(item) => item[ItemParser.COLOR]
	);
	const bundleStyles = allItemsInBundle.map(
		(item) => item[ItemParser.STYLE_TAGS]
	);
	const bundleItemIds = allItemsInBundle.map(
		(item) => item[ItemParser.ID]
	);

	const availableColors = intersection(filterByColors, bundleColors);
	const availableStyles = intersection(filterByStyles, bundleStyles);
	const availableIds = intersection(filterByItemId, bundleItemIds);

	const initialDisplayedItem = allItemsInBundle.find(
		(item) =>
			item[ItemParser.ID] === availableIds[0] ||
			item[ItemParser.COLOR] === availableColors[0] ||
			item[ItemParser.STYLE_TAGS] === availableStyles[0]
	);

	const [displayedItem, setDisplayedItem] = useState<Item>(
		initialDisplayedItem ?? allItemsInBundle[0]
	);

	useEffect(() => {
		setDisplayedItem(() => initialDisplayedItem || allItemsInBundle[0]);
	}, [allItemsInBundle, initialDisplayedItem]);

	return (
		<div>
			{displayedItem && !isLoading && (
				<div
					className='flex flex-col justify-center items-center
						laptop:mb-5
						pc:mb-20'
				>
					<div className='flex flex-col w-full justify-center items-center relative'>
						<Card
							bundleId={bundle[BundleParser.ID]}
							displayedItem={displayedItem}
							titleComponent={
								<div
									className='flex justify-between w-full items-center pl-10
										pr-5'
								>
									<CardTitle product={bundle} />
									<LikeButton
										product={displayedItem}
										productIdKey={ItemParser.ID}
									/>
								</div>
							}
							footerComponent={
								<CardColors
									allItemsInBundle={allItemsInBundle}
									displayedItem={displayedItem}
									setDisplayedItem={setDisplayedItem}
								/>
							}
						/>
					</div>
				</div>
			)}
		</div>
	);
};

export default BundleCard;
