import { Dispatch, SetStateAction } from 'react';

import {
	SewingKitItem,
	SewingKitItemParser,
} from '@/models/interfaces/sewingKitItem';

interface Props {
	kit: SewingKitItem;
	setDisplayedKit: Dispatch<SetStateAction<SewingKitItem | undefined>>;
	isSelected: boolean;
}

const CardColor: React.FC<Props> = ({ kit, setDisplayedKit, isSelected }) => {
	return (
		<button
			className={`size-10 rounded-full ${
				isSelected && 'ring-stone-700 ring-2'
			}`}
			style={{
				backgroundColor: kit[SewingKitItemParser.CUSTOM_HEX],
			}}
			onClick={() => setDisplayedKit(kit)}
		/>
	);
};

export default CardColor;
