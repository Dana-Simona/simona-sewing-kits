import { Dispatch, SetStateAction } from 'react';

import {
	SewingKitItem,
	SewingKitItemParser,
} from '@/models/interfaces/dbInterfaces/sewingKitItem';

import CardColor from './cardColor';

interface Props {
	allKitsInBundle: SewingKitItem[];
	displayedKit: SewingKitItem | undefined;
	setDisplayedKit: Dispatch<SetStateAction<SewingKitItem>>;
}

const CardColors: React.FC<Props> = ({
	allKitsInBundle,
	displayedKit,
	setDisplayedKit,
}) => {
	return (
		<div className='flex gap-5 w-full items-center justify-center'>
			{allKitsInBundle.map((kit) => (
				<CardColor
					kit={kit}
					setDisplayedKit={setDisplayedKit}
					isSelected={
						displayedKit?.[SewingKitItemParser.ID] ===
						kit?.[SewingKitItemParser.ID]
					}
					key={kit[SewingKitItemParser.ID]}
				/>
			))}
		</div>
	);
};

export default CardColors;
