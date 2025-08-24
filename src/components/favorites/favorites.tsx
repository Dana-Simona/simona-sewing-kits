'use client';

import FavoriteOutfits from '@/app/favorite/outfits/page';
import { Outfit, OutfitParser } from '@/models/interfaces/outfit';
import {
	SewingKitItem,
	SewingKitItemParser,
} from '@/models/interfaces/sewingKitItem';
import { TableNames } from '@/models/interfaces/tableNames';
import { User, UsersParser } from '@/models/interfaces/user';
import useGetData from '@/models/utils/db/getData';
import { useEffect, useState } from 'react';

interface Props {
	outfits?: boolean;
}

const Favorites: React.FC<Props> = ({ outfits }) => {
	const [favoriteKits, setFavoriteKits] = useState<SewingKitItem[]>([]);
	const [favoriteOutfits, setFavoriteOutfits] = useState<Outfit[]>([]);

	const { getData: getKits, isLoading: isKitsLoading } =
		useGetData<SewingKitItem>(TableNames.SEWING_KIT_ITEMS);
	const { getData: getOutfits, isLoading: isOutfitsLoading } =
		useGetData<Outfit>(TableNames.OUTFITS);

	useEffect(() => {
		const fetchData = async () => {
			const localStorageUser = localStorage.getItem('User');
			const user: User = localStorageUser && JSON.parse(localStorageUser);
			const userFavorites = user?.[UsersParser.FAVORITES];
			if (outfits) {
				const outfits = await getOutfits({
					where: { [OutfitParser.ID]: userFavorites },
				});

				setFavoriteOutfits(outfits);
			} else {
				const kits = await getKits({
					where: { [SewingKitItemParser.ID]: userFavorites },
				});

				setFavoriteKits(kits);
			}
		};

		fetchData();
	}, []);

	return (
		<div>
			{outfits ? (
				isOutfitsLoading ? (
					<span>outfits are loading</span>
				) : (
					<div>
						{favoriteOutfits.map((favorite) => (
							<div key={favorite[OutfitParser.ID]}>
								{favorite[OutfitParser.ID]}
							</div>
						))}
					</div>
				)
			) : isKitsLoading ? (
				<span>sewing kits are loading</span>
			) : (
				<div>
					{favoriteKits.map((favorite) => (
						<div key={favorite[SewingKitItemParser.ID]}>
							{favorite[SewingKitItemParser.ID]}
						</div>
					))}
				</div>
			)}
		</div>
	);
};

export default Favorites;
