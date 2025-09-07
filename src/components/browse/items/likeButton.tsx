'use client';
import useLikeButton from './useLikeButton';

interface Props {
	product: any;
	productIdKey: string;
}

const LikeButton: React.FC<Props> = ({ product, productIdKey }) => {
	const { isLiked, handleLike } = useLikeButton({
		product,
		productIdKey: productIdKey,
	});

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
