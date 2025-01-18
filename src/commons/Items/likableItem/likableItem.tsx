'use client';
import { useEffect, useState } from 'react';

import useGetData from '@/models/utils/getData';
import { mockItem1, SewingKitItem } from '@/models/interfaces/sewingKitItem';

import PcCard from './pcCard';
import PhoneCard from './phoneCard';
import CardTitle from './cardTitle';
import CardPrice from './cardPrice';
import LikeButton from './likeButton';
import CardColorOptions from './cardColorOptions';
import { ShopItemsBundle, ShopItemsBundleParser } from '@/models/interfaces/shopItemBundle';
import { TableNames } from '@/models/interfaces/tableNames';
import { isEqual } from 'lodash';

interface Props {
	bundle: ShopItemsBundle;
}

const LikableItem: React.FC<Props> = ({ bundle }) => {
	const { data: items } = useGetData<SewingKitItem>(TableNames.SEWING_KIT_ITEMS, {
		id: bundle[ShopItemsBundleParser.ITEM_IDS_PER_COLOR],
	});

	const [itemsPerColor, setItemsPerColor] = useState<SewingKitItem[]>(items ?? []);
	const [currentColorShowing, seCurrentColorShowing] = useState<SewingKitItem>(itemsPerColor[0]);
	const [hoveredColorShowing, setHoveredColorShowing] = useState<SewingKitItem>(currentColorShowing);

	useEffect(() => {
		if (!isEqual(itemsPerColor, items)) {
			setItemsPerColor(items ?? []);
			seCurrentColorShowing(items ? items[0] : itemsPerColor[0]);
			setHoveredColorShowing(items ? items[0] : itemsPerColor[0]);
		}
	}, [items]);

	return (
		<div className='relative'>
			<LikeButton itemId={bundle.id} />

			<CardTitle title={bundle.title} />

			<PcCard
				imgSrc={hoveredColorShowing?.src}
				className='hidden tablet:flex'
				id={bundle[ShopItemsBundleParser.ID]}
			/>
			<PhoneCard
				imgSrc={hoveredColorShowing?.src}
				className='flex tablet:hidden'
				id={bundle[ShopItemsBundleParser.ID]}
			/>

			<div className='flex items-center tablet:justify-center justify-between relative'>
				<CardColorOptions
					itemsByColor={items || []}
					setCurrentColorShowing={setHoveredColorShowing}
					defaultColorShowing={currentColorShowing}
					setDefaultColorShowing={seCurrentColorShowing}
				/>
				<CardPrice price={bundle[ShopItemsBundleParser.GENERAL_PRICE]} />
			</div>
		</div>
	);
};

export default LikableItem;
