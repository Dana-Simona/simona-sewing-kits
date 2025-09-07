import useOutfit from '@/models/utils/db/useOutfit';
import { Outfit, OutfitParser } from '@/models/interfaces/dbInterfaces/outfit';
import { OutfitVariationsParser } from '@/models/interfaces/dbInterfaces/outfitVariations';
import LikeButton from '../browse/items/likeButton';

interface Props {
	outfit: Outfit;
}

const OutfitCard: React.FC<Props> = ({ outfit }) => {
	const { data: variations } = useOutfit(outfit[OutfitParser.ID]);

	return (
		<div className='bg-gray-400 card flex justify-center items-center relative'>
			<img
				src='/outfits/model.png'
				className='h-full'
			/>
			{variations?.map((variation) => (
				<img
					src={variation[OutfitVariationsParser.PNG_SRC]}
					className='absolute w-72'
					style={{
						top: variation[OutfitVariationsParser.Y],
						left: variation[OutfitVariationsParser.X],
					}}
					key={variation[OutfitVariationsParser.ID]}
				/>
			))}
			<LikeButton
				product={outfit}
				productIdKey={OutfitParser.ID}
			/>
		</div>
	);
};

export default OutfitCard;
