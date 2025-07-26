import { useState } from 'react';

import { User, UsersParser } from '@/models/interfaces/user';
import { SewingKitItem, SewingKitItemParser } from '@/models/interfaces/sewingKitItem';
import { ShopItemsBundle, ShopItemsBundleParser } from '@/models/interfaces/shopItemBundle';

interface Props {
	product: ShopItemsBundle;
}

const LikeButton: React.FC<Props> = ({ product }) => {
	// const { getData } = useGetData<SewingKitItem>(TableNames.SEWING_KIT_ITEMS);

	const [displayedKit, setDisplayedKit] = useState<SewingKitItem>();
	const [isLiked, setIsLiked] = useState<boolean>(false);

	const handleLike = () => {
		setIsLiked((prev) => !prev);
		const likedKitId = displayedKit?.[SewingKitItemParser.ID] || '';
		const user = JSON.parse(localStorage.getItem('User') || '');
		const userCurrentFavorites: string[] = user?.[UsersParser.FAVORITES];

		const isKitAlreadyFaved: boolean = userCurrentFavorites.some((fav) => fav === likedKitId);
		const removeKit: string[] = userCurrentFavorites.filter((fav) => fav !== likedKitId);
		const addKit: string[] = [...userCurrentFavorites, likedKitId];

		const updatedFavList: string[] = isKitAlreadyFaved ? removeKit : addKit;
		const updatedUser: User = { ...user, [UsersParser.FAVORITES]: updatedFavList };
		localStorage.setItem('User', JSON.stringify(updatedUser));
	};

	return (
		<button
			className={`size-12 rounded-full absolute top-0 left-0 shadow-2xl ${isLiked ? 'bg-red-800' : 'bg-white'}`}
			onClick={handleLike}
		/>
	);
};

export default LikeButton;
