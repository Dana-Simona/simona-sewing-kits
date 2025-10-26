import { intersection } from 'lodash';
import { useEffect, useState } from 'react';

import { BasicColors } from '@/models/enums/colors';
import { GarmentStyles } from '@/models/enums/garmentStyles';
import useKitsInBundle from '@/models/utils/db/useKitsInBundle';
import {
	SewingKitItem,
	SewingKitItemParser,
} from '@/models/interfaces/dbInterfaces/sewingKitItem';
import {
	ShopItemsBundle,
	ShopItemsBundleParser,
} from '@/models/interfaces/dbInterfaces/shopItemBundle';

import Card from './card';
import CardTitle from './cardTitle';
import LikeButton from './likeButton';
import CardColors from './cardColors/cardColors';

interface Props {
	bundle: ShopItemsBundle;
	colors?: boolean;
	filterByColors?: BasicColors[];
	filterByStyles?: GarmentStyles[];
	filterByKitId?: string[];
}

const BundleCard: React.FC<Props> = ({
	bundle,
	filterByColors,
	filterByStyles,
	filterByKitId,
}) => {
	const { data: allKitsInBundle, isLoading } = useKitsInBundle(
		bundle[ShopItemsBundleParser.ID]
	);

	const bundleColors = allKitsInBundle.map(
		(kit) => kit[SewingKitItemParser.COLOR]
	);
	const bundleStyles = allKitsInBundle.map(
		(kit) => kit[SewingKitItemParser.STYLE_TAGS]
	);
	const bundleKitIds = allKitsInBundle.map(
		(kit) => kit[SewingKitItemParser.ID]
	);

	const availableColors = intersection(filterByColors, bundleColors);
	const availableStyles = intersection(filterByStyles, bundleStyles);
	const availableIds = intersection(filterByKitId, bundleKitIds);

	const initialDisplayedKit = allKitsInBundle.find(
		(kit) =>
			kit[SewingKitItemParser.ID] === availableIds[0] ||
			kit[SewingKitItemParser.COLOR] === availableColors[0] ||
			kit[SewingKitItemParser.STYLE_TAGS] === availableStyles[0]
	);

	const [displayedKit, setDisplayedKit] = useState<SewingKitItem>(
		initialDisplayedKit ?? allKitsInBundle[0]
	);

	useEffect(() => {
		setDisplayedKit(() => initialDisplayedKit || allKitsInBundle[0]);
	}, [allKitsInBundle, initialDisplayedKit]);

	return (
		<div>
			{displayedKit && !isLoading && (
				<div
					className='flex flex-col justify-center items-center
						laptop:mb-5
						pc:mb-20'
				>
					<div className='flex flex-col w-full justify-center items-center relative'>
						<Card
							bundleId={bundle[ShopItemsBundleParser.ID]}
							displayedKit={displayedKit}
							titleComponent={
								<div
									className='flex justify-between w-full items-center pl-10
										pr-5'
								>
									<CardTitle product={bundle} />
									<LikeButton
										product={displayedKit}
										productIdKey={SewingKitItemParser.ID}
									/>
								</div>
							}
							footerComponent={
								<CardColors
									allKitsInBundle={allKitsInBundle}
									displayedKit={displayedKit}
									setDisplayedKit={setDisplayedKit}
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
