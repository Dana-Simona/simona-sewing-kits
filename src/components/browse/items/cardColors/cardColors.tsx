import {
	SewingKitItem,
	SewingKitItemParser,
} from '@/models/interfaces/sewingKitItem';

import CardColor from './cardColor';
import { Dispatch, SetStateAction, } from 'react';

interface Props {
	allKitsInBundle: SewingKitItem[];
	displayedKit: SewingKitItem | undefined;
	setDisplayedKit: Dispatch<SetStateAction<SewingKitItem | undefined>>;
}

const CardColors: React.FC<Props> = ({
	allKitsInBundle,
	displayedKit,
	setDisplayedKit,
}) => {
	return (
		<div className='flex gap-5 w-full items-center justify-center mt-3 mb-2 '>
			{allKitsInBundle.map((kit) => (
				<CardColor
					kit={kit}
					setDisplayedKit={setDisplayedKit}
					isSelected={
						displayedKit?.[SewingKitItemParser.ID] === kit?.[SewingKitItemParser.ID]
					}
					key={kit[SewingKitItemParser.ID]}
				/>
			))}
		</div>
	);
};

export default CardColors;
