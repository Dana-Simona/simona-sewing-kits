import { useEffect, useState } from 'react';

import useGetData from '@/models/utils/db/getData';
import { TableNames } from '@/models/interfaces/tableNames';
import {
	SewingKitItem,
	SewingKitItemParser,
} from '@/models/interfaces/sewingKitItem';
import {
	ShopItemsBundle,
	ShopItemsBundleParser,
} from '@/models/interfaces/shopItemBundle';

import LikeButton from './likeButton';
import CardColors from './cardColors/cardColors';
import CardPrice from './cardPrice';
import CardTitle from './cardTitle';
import Link from 'next/link';
import { URL_bundlePagePrefix } from '@/models/utils/urlPaths';
import Card from './card';

interface Props {
	product: ShopItemsBundle;
	colors?: boolean;
}

const LikableCard: React.FC<Props> = ({ product, colors }) => {
	const { getData, isLoading } = useGetData<SewingKitItem>(
		TableNames.SEWING_KIT_ITEMS
	);

	const [allKitsInBundle, setAllKitsInBundle] = useState<SewingKitItem[]>([]);
	const [displayedKit, setDisplayedKit] = useState<SewingKitItem>();

	useEffect(() => {
		const initializeItem = async () => {
			const kitsInBundle = await getData({
				where: {
					[SewingKitItemParser.BUNDLE_ID]:
						product[ShopItemsBundleParser.ID],
				},
			});
			setAllKitsInBundle(kitsInBundle);
		};
		initializeItem();
	}, []);

	useEffect(() => {
		setDisplayedKit(() => allKitsInBundle[0]);
	}, [allKitsInBundle]);

	return (
		<div>
			{displayedKit && !isLoading && (
				<div
					className='flex flex-col justify-center items-center
				laptop:mb-5
				pc:mb-20'
				>
					<CardTitle product={product} />
					<div className='flex flex-col w-full justify-center items-center relative'>
						<Card
							bundle={product}
							displayedKit={displayedKit}
						/>
						<LikeButton product={displayedKit} />
					</div>
					{colors && (
						<>
							<CardColors
								allKitsInBundle={allKitsInBundle}
								displayedKit={displayedKit}
								setDisplayedKit={setDisplayedKit}
							/>
							<CardPrice product={product} />
						</>
					)}
				</div>
			)}
		</div>
	);
};

export default LikableCard;
