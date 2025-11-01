'use client';
import { isEqual } from 'lodash';
import { Dispatch, PropsWithChildren, SetStateAction } from 'react';

import {
	SewingKitItem,
	SewingKitItemParser,
} from '@/models/interfaces/dbInterfaces/sewingKitItem';

import CardColor from '../browse/items/cardColors/cardColor';
import CircledItems from '@/commons/circledItems/circledItems';
import { cn } from '@/lib/utils';
import DecorativeSpinningCircles from './decorativeSpinningCircles';

interface Props {
	kits: SewingKitItem[];
	setShownImageSrc: Dispatch<SetStateAction<string>>;
	selectedKit: SewingKitItem;
	setSelectedKit: Dispatch<SetStateAction<SewingKitItem>>;
}

const ViewColors: React.FC<Props & PropsWithChildren> = ({
	children,
	kits,
	setShownImageSrc,
	selectedKit,
	setSelectedKit,
}) => {
	const colorElement = (kit: SewingKitItem) => {
		return (
			<CardColor
				key={kit[SewingKitItemParser.ID]}
				isSelected={isEqual(selectedKit, kit)}
				kit={kit}
				setDisplayedKit={setSelectedKit}
				onClick={() => setShownImageSrc(kit[SewingKitItemParser.SRC])}
			/>
		);
	};

	return (
		<div className='flex w-[90vw] h-[60vh] justify-center items-center relative '>
			<DecorativeSpinningCircles />
			<div className='w-8/10 absolute left-0 top-0'>{children}</div>
			<div className='w-8/10 absolute right-0 h-full justify-center items-center flex'>
				<CircledItems
					items={kits}
					element={colorElement}
					radius={'300%'}
					startDegree={-20}
					endDegree={58}
					containerClassName='absolute'
				/>
			</div>
		</div>
	);
};

export default ViewColors;
