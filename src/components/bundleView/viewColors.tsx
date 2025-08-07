'use client';
import { Dispatch, SetStateAction } from 'react';

import {
	SewingKitItem,
	SewingKitItemParser,
} from '@/models/interfaces/sewingKitItem';
import { ShopItemsBundle } from '@/models/interfaces/shopItemBundle';

import CardColor from '../browse/items/cardColors/cardColor';
import { isEqual } from 'lodash';

interface Props {
	kits: SewingKitItem[];
	setShownImageSrc: Dispatch<SetStateAction<string>>;
	selectedKit: SewingKitItem;
	setSelectedKit: Dispatch<SetStateAction<SewingKitItem>>;
}

const ViewColors: React.FC<Props> = ({
	kits,
	setShownImageSrc,
	selectedKit,
	setSelectedKit,
}) => {
	return (
		<div className='flex gap-5'>
			{kits.map((kit) => (
				<CardColor
					isSelected={isEqual(selectedKit, kit)}
					kit={kit}
					setDisplayedKit={setSelectedKit}
					onClick={() =>
						setShownImageSrc(kit[SewingKitItemParser.SRC])
					}
					key={kit[SewingKitItemParser.ID]}
				/>
			))}
		</div>
	);
};

export default ViewColors;
