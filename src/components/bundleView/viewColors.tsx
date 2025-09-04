'use client';
import { Dispatch, SetStateAction } from 'react';

import {
	SewingKitItem,
	SewingKitItemParser,
} from '@/models/interfaces/dbInterfaces/sewingKitItem';
import { ShopItemsBundle } from '@/models/interfaces/dbInterfaces/shopItemBundle';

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
		<div
			className='flex gap-5 items-center
				laptop:flex-col laptop:col-span-1 
				laptop:row-start-2 laptop:row-span-full laptop:py-10 laptop:mt-14
				laptop:bg-gray-400 laptop:h-fit laptop:rounded-r-5xl laptop:justify-center
				laptop:mr-5'
		>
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
