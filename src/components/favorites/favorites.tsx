'use client';

import useGetData from '@/models/utils/db/useGetData';
import { Outfit, OutfitParser } from '@/models/interfaces/dbInterfaces/outfit';
import { TableNames } from '@/models/interfaces/dbInterfaces/tableNames';
import { User, UsersParser } from '@/models/interfaces/dbInterfaces/user';
import {
	SewingKitItem,
	SewingKitItemParser,
} from '@/models/interfaces/dbInterfaces/sewingKitItem';

import Favorite from './favorite';
import NoFavoritesFound from './noFavoritesFound';
import OutfitCard from '../exploreOutfits/outfitCard/outfitCard';

interface Props {
	isOutfits?: boolean;
}

const Favorites: React.FC<Props> = ({ isOutfits }) => {
	const localStorageUser = localStorage.getItem('User');
	const user: User = localStorageUser && JSON.parse(localStorageUser);
	const userFavorites = user?.[UsersParser.FAVORITES];

	const { data: favoriteOutfits, isLoading: isOutfitsLoading } =
		useGetData<Outfit>(TableNames.OUTFITS, {
			where: { [OutfitParser.ID]: userFavorites },
		});

	const { data: favoriteKits, isLoading: isKitsLoading } =
		useGetData<SewingKitItem>(TableNames.SEWING_KIT_ITEMS, {
			where: { [SewingKitItemParser.ID]: userFavorites },
		});

	return (
		<div>
			{isOutfits ? (
				isOutfitsLoading ? (
					<span>outfits are loading</span>
				) : (
					<div className='grid grid-cols-2 gap-10'>
						{favoriteOutfits.length > 0 ? (
							favoriteOutfits.map((outfit) => (
								<OutfitCard
									outfit={outfit}
									key={outfit[OutfitParser.ID]}
								/>
							))
						) : (
							<NoFavoritesFound isOutfitsTab />
						)}
					</div>
				)
			) : isKitsLoading ? (
				<span>sewing kits are loading</span>
			) : (
				<div className='flex flex-col p-10 gap-10'>
					{favoriteKits.length > 0 ? (
						favoriteKits.map((kit) => <Favorite kit={kit} />)
					) : (
						<NoFavoritesFound />
					)}
				</div>
			)}
		</div>
	);
};

export default Favorites;
