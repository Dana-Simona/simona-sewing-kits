'use client';
import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { LoaderCircle } from 'lucide-react';

import useGetData from '@/models/utils/db/getData';
import useUpdateData from '@/models/utils/db/updateData';
import { TableNames } from '@/models/interfaces/tableNames';
import { User, UsersParser } from '@/models/interfaces/user';
import LikableItem from '@/commons/Items/likableItem/likableItem';
import { ShopItemsBundle, ShopItemsBundleParser } from '@/models/interfaces/shopItemBundle';

const SewingKitsShop: React.FC = () => {
	const { data: session } = useSession();
	const userName = session?.user?.name ?? ''; //TODO: change to userId

	const { data: bundles } = useGetData<ShopItemsBundle>(TableNames.SHOP_ITEM_BUNDLES);

	const { data: userData, isLoading } = useGetData<User>(TableNames.USERS, {
		where: { [UsersParser.ID]: userName ?? '' },
	});
	const { updateData } = useUpdateData(TableNames.USERS);

	const listFromDb = userData?.[0]?.[UsersParser.FAVORITES] || [];
	const [favoritesList, setFavoritesList] = useState<string[]>(listFromDb);

	useEffect(() => {
		setFavoritesList(listFromDb);
	}, [isLoading]);

	useEffect(() => {
		updateData(
			{
				[UsersParser.ID]: userName,
			},
			{
				[UsersParser.FAVORITES]: favoritesList,
			}
		);
	}, [favoritesList]);

	return (
		<>
			{!isLoading ? (
				<div className='mb-64 grid gap-[1rem] grid-cols-2 laptop:grid-cols-3'>
					{bundles?.map((bundle) => (
						<LikableItem
							bundle={bundle}
							key={bundle[ShopItemsBundleParser.ID]}
							favoritesList={favoritesList}
							setFavoritesList={setFavoritesList}
						/>
					))}
				</div>
			) : (
				<LoaderCircle size={40} className='animate-spin' />
			)}
		</>
	);
};

export default SewingKitsShop;
