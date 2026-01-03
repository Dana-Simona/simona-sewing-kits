'use client';
import { isEqual } from 'lodash';
import { Dispatch, PropsWithChildren, SetStateAction } from 'react';

import CircledItems from '@/commons/circledItems/circledItems';
import {
	SewingKitItem,
	SewingKitItemParser,
} from '@/models/interfaces/dbInterfaces/sewingKitItem';

import CardColor from '../browse/items/cardColors/cardColor';
import DecorativeSpinningCircles from './decorativeSpinningCircles';

interface Props {
	kits: SewingKitItem[];
	setShownImageSrc: Dispatch<SetStateAction<string>>;
	selectedKit: SewingKitItem;
	setSelectedKit: Dispatch<SetStateAction<SewingKitItem>>;
	layout: 'circleDeco' | 'plain';
	itemClassName?: string;
}

const ViewColors: React.FC<Props & PropsWithChildren> = ({
	children,
	kits,
	setShownImageSrc,
	selectedKit,
	setSelectedKit,
	layout,
	itemClassName,
}) => {
	const colorElement = (kit: SewingKitItem) => {
		return (
			<CardColor
				key={kit[SewingKitItemParser.ID]}
				isSelected={isEqual(selectedKit, kit)}
				kit={kit}
				setDisplayedKit={setSelectedKit}
				onClick={() => setShownImageSrc(kit[SewingKitItemParser.SRC])}
				className={itemClassName}
			/>
		);
	};

	const startRadius = -25 * kits.length + 80;

	return (
		<>
			{layout === 'circleDeco' && (
				<div className='grid grid-cols-4 relative items-center'>
					<DecorativeSpinningCircles />
					<div className='h-full z-10 col-span-3'>{children}</div>
					<div className='w-8/10 absolute right-0 h-full justify-center items-center flex z-20'>
						<CircledItems
							items={kits}
							element={colorElement}
							radius={'300%'}
							startDegree={startRadius}
							endDegree={62}
							containerClassName='absolute'
						/>
					</div>
				</div>
			)}
			{layout === 'plain' && (
				<div className='flex w-full justify-center gap-4'>
					{kits.map((kit) => (
						<div key={kit[SewingKitItemParser.ID]}>
							{colorElement(kit)}
						</div>
					))}
				</div>
			)}
		</>
	);
};

export default ViewColors;
