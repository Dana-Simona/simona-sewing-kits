import HeartIcon from '@/assets/icons/favoriteHeart/heartIcon';
import FullHeartIcon from '@/assets/icons/favoriteHeart/fullHeartIcon';
import { useSession } from 'next-auth/react';
import useUpdateData from '@/models/utils/updateData';
import { User } from '@/models/interfaces/user';
import { useEffect, useState } from 'react';
import useGetData from '@/models/utils/getData';
import { TableNames } from '@/models/interfaces/tableNames';

interface Props {
	itemId: string;
}

const LikeButton: React.FC<Props> = ({ itemId }) => {
	const { data: session } = useSession();
	const userName = session?.user?.name ?? ''; //TODO: change to userId

	const { data: userData } = useGetData<User>(TableNames.USERS, {
		id: userName ?? '',
	});
	const { data, error, loading, updateData } = useUpdateData<User>(TableNames.USERS);
	const [favoritesList, setFavoritesList] = useState<string[]>([]);

	const handleLikeToggle = async () => {
		await updateData({ id: userName }, { favorites: ['aaa'] });
	};

	return (
		<button
			className='aspect-square bg-white rounded-full shadow-lg absolute left-0 top-0 w-6 tablet:w-12 flex justify-center items-center'
			onClick={handleLikeToggle}
		>
			{/* @ts-ignore */}
			{favoritesList?.favorites?.find((favorite: string) => favorite === itemId) ? (
				<FullHeartIcon className='scale-75 tablet:scale-100' />
			) : (
				<HeartIcon className='scale-75 tablet:scale-100' />
			)}
		</button>
	);
};

export default LikeButton;
