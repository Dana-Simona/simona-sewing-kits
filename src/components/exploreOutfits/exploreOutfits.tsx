'use client';

import useGetData from '@/models/utils/db/useGetData';
import OutfitsCatalog from './outfitsCatalog';
import { Outfit, OutfitParser } from '@/models/interfaces/dbInterfaces/outfit';
import { TableNames } from '@/models/interfaces/dbInterfaces/tableNames';
import { User } from 'next-auth';

const ExploreOutfits: React.FC = () => {
	const { data: outfits, isLoading } = useGetData<Outfit>(TableNames.OUTFITS);

	const localUser = localStorage.getItem('User');
	const user: User | undefined = localUser && JSON.parse(localUser);

	const myOutfits = outfits.filter(
		(outfit) => outfit[OutfitParser.CREATOR_ID] === user?.id
	);

	const othersOutfits = outfits.filter(
		(outfit) => outfit[OutfitParser.CREATOR_ID] !== user?.id
	);

	return (
		<div>
			{!isLoading ? (
				<>
					<OutfitsCatalog
						outfits={myOutfits}
						title='My outfits'
					/>
					<OutfitsCatalog
						outfits={othersOutfits}
						title="Other's outfits"
					/>
				</>
			) : (
				<span>Loading...</span>
			)}
		</div>
	);
};

export default ExploreOutfits;
