import { xor } from 'lodash';
import { Dispatch, SetStateAction, useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';

import useGetData from '@/models/utils/db/getData';
import useUpdateData from '@/models/utils/db/updateData';
import { TableNames } from '@/models/interfaces/tableNames';
import { User, UsersParser } from '@/models/interfaces/user';
import HeartIcon from '@/assets/icons/favoriteHeart/heartIcon';
import FullHeartIcon from '@/assets/icons/favoriteHeart/fullHeartIcon';

interface Props {
	itemId: string;
	favoritesList: string[];
	setFavoritesList: Dispatch<SetStateAction<string[]>>;
}

const LikeButton: React.FC<Props> = ({ itemId, favoritesList, setFavoritesList }) => {
	// const { data: session } = useSession();
	// const userName = session?.user?.name ?? ''; //TODO: change to userId

	// const { data: userData, refetch } = useGetData<User>(TableNames.USERS, {
	// 	where: { [UsersParser.ID]: userName ?? '' },
	// });

	// const currentUserFavorites = userData?.[0]?.[UsersParser.FAVORITES] || [];

	// const { error, updateData } = useUpdateData(TableNames.USERS);

	const handleLikeToggle = async () => {
		const newFavoritesList = xor(favoritesList, [itemId]);
		setFavoritesList(newFavoritesList);

		// await refetch();
		// await updateData(
		// 	{
		// 		[UsersParser.ID]: userName,
		// 	},
		// 	{
		// 		[UsersParser.FAVORITES]: newFavoritesList,
		// 	}
		// );
		// await refetch();
	};

	return (
		<button
			className='aspect-square bg-white rounded-full shadow-lg absolute left-0 top-0 w-6 tablet:w-12 flex justify-center items-center'
			onClick={handleLikeToggle}
		>
			{favoritesList?.find((favorite: string) => favorite === itemId) ? (
				<FullHeartIcon className='scale-75 tablet:scale-100' />
			) : (
				<HeartIcon className='scale-75 tablet:scale-100' />
			)}
		</button>
	);
};

export default LikeButton;
