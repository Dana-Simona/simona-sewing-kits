'use client';

import useGetData from '@/models/utils/db/useGetData';
import { OutfitParser } from '@/models/interfaces/dbInterfaces/outfit';
import { TableNames } from '@/models/interfaces/dbInterfaces/tableNames';
import { User, UsersParser } from '@/models/interfaces/dbInterfaces/user';
import { OutfitLayer } from '@/models/interfaces/dbInterfaces/outfitLayers';
import {
	SewingKitItem,
	SewingKitItemParser,
} from '@/models/interfaces/dbInterfaces/sewingKitItem';

import Favorite from './favorite';
import NoFavoritesFound from './noFavoritesFound';

interface Props {
	isOutfits?: boolean;
}

const Favorites: React.FC<Props> = ({ isOutfits }) => {
	const localStorageUser = localStorage.getItem('User');
	const user: User = localStorageUser && JSON.parse(localStorageUser);
	const userFavorites = user?.[UsersParser.FAVORITES];

	const { data: favoriteOutfits, isLoading: isOutfitsLoading } =
		useGetData<OutfitLayer>(TableNames.OUTFITS, {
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
					<div>
						{favoriteOutfits.length > 0 ? (
							favoriteOutfits.map((favorite) => (
								<div key={favorite[OutfitParser.ID]}>
									{favorite[OutfitParser.ID]}
								</div>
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
