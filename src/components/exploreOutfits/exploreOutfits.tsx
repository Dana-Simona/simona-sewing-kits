'use client';
import { User } from 'next-auth';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

import OutfitsCatalog from './outfitsCatalog';

const ExploreOutfits: React.FC = () => {
	const localUser = localStorage.getItem('User');
	const user: User | undefined = localUser && JSON.parse(localUser);
	const router = useRouter();

	useEffect(() => {
		router.refresh;
	}, []);

	return (
		<div>
			{user?.id && (
				<>
					<OutfitsCatalog
						userId={user?.id}
						belongsTo='user'
						title='My outfits'
					/>
					<OutfitsCatalog
						userId={user?.id}
						belongsTo='others'
						title="Other's outfits"
					/>
				</>
			)}
		</div>
	);
};

export default ExploreOutfits;
