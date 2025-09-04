'use client';
import useBundle from '@/models/utils/db/useBundle';
import {
	SewingKitItem,
	SewingKitItemParser,
} from '@/models/interfaces/dbInterfaces/sewingKitItem';

import LikableCard from '../browse/items/likableCard';

interface Props {
	kit: SewingKitItem;
}

const Favorite: React.FC<Props> = ({ kit }) => {
	const { data: bundle } = useBundle(kit[SewingKitItemParser.BUNDLE_ID]);

	return (
		<div key={kit[SewingKitItemParser.ID]}>
			{bundle ? (
				<LikableCard
					bundle={bundle}
					initialDisplayedKit={kit}
				/>
			) : (
				<span>Error - bundle not found</span>
			)}
		</div>
	);
};

export default Favorite;
