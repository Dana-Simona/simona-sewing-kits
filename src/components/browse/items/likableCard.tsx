import { useEffect, useState } from 'react';

import {
	SewingKitItem,
	SewingKitItemParser,
} from '@/models/interfaces/dbInterfaces/sewingKitItem';
import useKitsForBundle from '@/models/utils/db/useKitsForBundle';
import {
	ShopItemsBundle,
	ShopItemsBundleParser,
} from '@/models/interfaces/dbInterfaces/shopItemBundle';

import Card from './card';
import CardPrice from './cardPrice';
import CardTitle from './cardTitle';
import LikeButton from './likeButton';
import CardColors from './cardColors/cardColors';

interface Props {
	bundle: ShopItemsBundle;
	colors?: boolean;
	initialDisplayedKit?: SewingKitItem;
}

const LikableCard: React.FC<Props> = ({
	bundle,
	colors,
	initialDisplayedKit,
}) => {
	const { data: allKitsInBundle, isLoading } = useKitsForBundle(
		bundle[ShopItemsBundleParser.ID]
	);

	const [displayedKit, setDisplayedKit] = useState<SewingKitItem>(
		initialDisplayedKit ?? allKitsInBundle[0]
	);

	useEffect(() => {
		setDisplayedKit(() => initialDisplayedKit || allKitsInBundle[0]);
	}, [allKitsInBundle]);

	return (
		<div>
			{displayedKit && !isLoading && (
				<div
					className='flex flex-col justify-center items-center
				laptop:mb-5
				pc:mb-20'
				>
					<CardTitle product={bundle} />
					<div className='flex flex-col w-full justify-center items-center relative'>
						<Card
							bundleId={bundle[ShopItemsBundleParser.ID]}
							displayedKit={displayedKit}
						/>
						<LikeButton
							product={displayedKit}
							productIdKey={SewingKitItemParser.ID}
						/>
					</div>
					{colors && (
						<>
							<CardColors
								allKitsInBundle={allKitsInBundle}
								displayedKit={displayedKit}
								setDisplayedKit={setDisplayedKit}
							/>
							<CardPrice product={bundle} />
						</>
					)}
				</div>
			)}
		</div>
	);
};

export default LikableCard;
