'use client';
import useLikeButton from './useLikeButton';

import { SewingKitItem } from '@/models/interfaces/dbInterfaces/sewingKitItem';

interface Props {
	product: SewingKitItem;
}

const LikeButton: React.FC<Props> = ({ product }) => {
	const { isLiked, handleLike } = useLikeButton({ product });

	return (
		<button
			className={`size-12 rounded-full absolute top-0 left-0 shadow-2xl ${
				isLiked ? 'bg-red-800' : 'bg-white'
			}
			pc:size-20`}
			onClick={handleLike}
		/>
	);
};

export default LikeButton;
