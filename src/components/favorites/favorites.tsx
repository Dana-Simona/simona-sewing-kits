'use client';

import useGetData from '@/models/utils/db/useGetData';
import CustomCatalog from '@/commons/customCatalog/customCatalog';
import { TableNames } from '@/models/interfaces/dbInterfaces/tableNames';
import { User, UsersParser } from '@/models/interfaces/dbInterfaces/user';
import { Outfit, OutfitParser } from '@/models/interfaces/dbInterfaces/outfit';
import {
	SewingKitItem,
	SewingKitItemParser,
} from '@/models/interfaces/dbInterfaces/sewingKitItem';

import NoFavoritesFound from './noFavoritesFound';
import OutfitCard from '../exploreOutfits/outfitCard/outfitCard';
import Favorite from './favorite';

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

	const mappedFavKitIds = favoriteKits.map(
		(kit) => kit[SewingKitItemParser.ID]
	);

	const mappedFavOutfitIds = favoriteOutfits.map(
		(outfit) => outfit[OutfitParser.ID]
	);

	const renderKitCard = (kit: SewingKitItem): React.ReactElement => {
		return <Favorite kit={kit} />;
	};

	const renderOutfitCard = (outfit: Outfit): React.ReactElement => {
		return (
			<OutfitCard
				outfit={outfit}
				key={outfit[OutfitParser.ID]}
			/>
		);
	};

	return (
		<div>
			{isOutfits ? (
				isOutfitsLoading ? (
					<span>outfits are loading</span>
				) : (
					<div className='flex flex-col p-10 gap-10'>
						{favoriteOutfits.length > 0 ? (
							<CustomCatalog
								fetchFromTable={TableNames.OUTFITS}
								renderCard={renderOutfitCard}
								whereClause={{
									[OutfitParser.ID]: mappedFavOutfitIds,
								}}
							/>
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
						<CustomCatalog
							fetchFromTable={TableNames.SEWING_KIT_ITEMS}
							renderCard={renderKitCard}
							whereClause={{
								[SewingKitItemParser.ID]: mappedFavKitIds,
							}}
						/>
					) : (
						<NoFavoritesFound />
					)}
				</div>
			)}
		</div>
	);
};

export default Favorites;
