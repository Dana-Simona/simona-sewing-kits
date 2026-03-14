'use client';

import useGetData from '@/models/utils/db/useGetData';
import CustomCatalog from '@/commons/customCatalog/customCatalog';
import { TableNames } from '@/models/interfaces/dbInterfaces/tableNames';
import { User, UsersParser } from '@/models/interfaces/dbInterfaces/user';
import { Outfit, OutfitParser } from '@/models/interfaces/dbInterfaces/outfit';
import {
	Item,
	ItemParser,
} from '@/models/interfaces/dbInterfaces/item';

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

	const { data: favoriteItem, isLoading: isGarmentsLoading } =
		useGetData<Item>(TableNames.ITEMS, {
			where: { [ItemParser.ID]: userFavorites },
		});

	const mappedFavItemIds = favoriteItem.map(
		(item) => item[ItemParser.ID]
	);

	const mappedFavOutfitIds = favoriteOutfits.map(
		(outfit) => outfit[OutfitParser.ID]
	);

	const renderItemCard = (item: Item): React.ReactElement => {
		return <Favorite item={item} />;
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
			) : isGarmentsLoading ? (
				<span>Items are loading</span>
			) : (
				<div className='flex flex-col p-10 gap-10'>
					{favoriteItem.length > 0 ? (
						<CustomCatalog
							fetchFromTable={TableNames.ITEMS}
							renderCard={renderItemCard}
							whereClause={{
								[ItemParser.ID]: mappedFavItemIds,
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
