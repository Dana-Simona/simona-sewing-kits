import { useEffect, useState } from 'react';

import useGetData from '@/models/utils/db/getData';
import { TableNames } from '@/models/interfaces/tableNames';
import { SewingKitItem, SewingKitItemParser } from '@/models/interfaces/sewingKitItem';
import { ShopItemsBundle, ShopItemsBundleParser } from '@/models/interfaces/shopItemBundle';

import LikeButton from './likeButton';

interface Props {
	product: ShopItemsBundle;
}

const LikableCard: React.FC<Props> = ({ product }) => {
	const { getData } = useGetData<SewingKitItem>(TableNames.SEWING_KIT_ITEMS);

	const [allKitsInBundle, setAllKitsInBundle] = useState<SewingKitItem[]>([]);
	const [displayedKit, setDisplayedKit] = useState<SewingKitItem>();

	useEffect(() => {
		const initializeItem = () => {
			product[ShopItemsBundleParser.ITEM_IDS_PER_COLOR].forEach(async (kitId) => {
				const kit = await getData({ where: { [SewingKitItemParser.ID]: kitId } });
				await setAllKitsInBundle((prev) => [...prev, ...kit]);
			});
		};
		initializeItem();
	}, []);

	useEffect(() => {
		setDisplayedKit(() => allKitsInBundle[0]);
	}, [allKitsInBundle]);

	return (
		<div className='flex flex-col w-full justify-center items-center relative'>
			<LikeButton product={product} />
			<img
				src={displayedKit?.[SewingKitItemParser.SRC]}
				className='w-full h-full object-cover rounded-2xl aspect-[3/4]'
			/>
		</div>
	);
};

export default LikableCard;
