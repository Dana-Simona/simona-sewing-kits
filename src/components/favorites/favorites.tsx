'use client';
import { useEffect, useState } from 'react';

import useGetData from '@/models/utils/db/getData';
import { TableNames } from '@/models/interfaces/tableNames';
import { User, UsersParser } from '@/models/interfaces/user';
import { Outfit, OutfitParser } from '@/models/interfaces/outfit';
import {
	SewingKitItem,
	SewingKitItemParser,
} from '@/models/interfaces/sewingKitItem';
import Card from '../browse/items/card';
import { CustomInfiniteScroll } from '@/commons/infiniteScroll';
import LikableCard from '../browse/items/likableCard';
import {
	ShopItemsBundle,
	ShopItemsBundleParser,
} from '@/models/interfaces/shopItemBundle';
import Link from 'next/link';
import { Button } from '@/commons/button/button';
import { URL_home } from '@/models/utils/urlPaths';

interface Props {
	outfits?: boolean;
}

const Favorites: React.FC<Props> = ({ outfits }) => {
	const [favoriteKits, setFavoriteKits] = useState<SewingKitItem[]>([]);
	const [favoriteOutfits, setFavoriteOutfits] = useState<Outfit[]>([]);
	const [bundles, setBundles] = useState<ShopItemsBundle[]>([]);

	const { getData: getKits, isLoading: isKitsLoading } =
		useGetData<SewingKitItem>(TableNames.SEWING_KIT_ITEMS);
	const { getData: getOutfits, isLoading: isOutfitsLoading } =
		useGetData<Outfit>(TableNames.OUTFITS);
	const { getData: getBundles, isLoading: isBundlesLoading } =
		useGetData<ShopItemsBundle>(TableNames.SHOP_ITEM_BUNDLES);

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

	useEffect(() => {
		const fetchBundles = async () => {
			const bundleIds: string[] = favoriteKits.map(
				(kit) => kit[SewingKitItemParser.BUNDLE_ID]
			);
			const findBundles = await getBundles({
				where: { [ShopItemsBundleParser.ID]: bundleIds },
			});

			setBundles(findBundles);
		};

		fetchBundles();
	}, [favoriteKits]);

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
			) : isKitsLoading || isBundlesLoading ? (
				<span>sewing kits are loading</span>
			) : (
				<div className='flex flex-col p-10 gap-10'>
					{favoriteKits.length > 0 ? (
						favoriteKits.map((kit) => {
							const correspondingBundle = bundles.find(
								(bundle) =>
									bundle[ShopItemsBundleParser.ID] ===
									kit[SewingKitItemParser.BUNDLE_ID]
							);
							return (
								<div key={kit[SewingKitItemParser.ID]}>
									{correspondingBundle ? (
										<LikableCard
											bundle={correspondingBundle}
											initialDisplayedKit={kit}
										/>
									) : (
										<span>Error - bundle not found</span>
									)}
								</div>
							);
						})
					) : (
						<div className='flex flex-col items-center gap-3 mt-10'>
							<span>Nothing in your favorites yet</span>
							<Link href={URL_home}>
								<Button>
									Let's find you something you'll love!
								</Button>
							</Link>
						</div>
					)}
				</div>
			)}
		</div>
	);
};

export default Favorites;
