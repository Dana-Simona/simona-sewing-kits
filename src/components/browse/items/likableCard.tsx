import { useEffect, useState } from 'react';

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
	initialDisplayedKit?: SewingKitItem;
}

const LikableCard: React.FC<Props> = ({
	bundle,
	colors,
	initialDisplayedKit,
}) => {
	const { data: allKitsInBundle, isLoading } = useKitsInBundle(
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
					<div className='flex flex-col w-full justify-center items-center relative'>
						<Card
							bundleId={bundle[ShopItemsBundleParser.ID]}
							displayedKit={displayedKit}
							titleComponent={
								<div className='flex justify-between w-full items-center pl-10 pr-5'>
									<CardTitle product={bundle} />
									<LikeButton
										product={displayedKit}
										productIdKey={SewingKitItemParser.ID}
									/>
								</div>
							}
							footerComponent={
								colors ? (
									<>
										<CardColors
											allKitsInBundle={allKitsInBundle}
											displayedKit={displayedKit}
											setDisplayedKit={setDisplayedKit}
										/>
										{/* <CardPrice product={bundle} /> */}
									</>
								) : (
									<></>
								)
							}
						/>
					</div>
				</div>
			)}
		</div>
	);
};

export default LikableCard;
