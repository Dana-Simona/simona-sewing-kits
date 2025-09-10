import useOutfitForVariants from '@/models/utils/db/useOutfitForVariants';
import { Outfit, OutfitParser } from '@/models/interfaces/dbInterfaces/outfit';
import { OutfitVariationsParser } from '@/models/interfaces/dbInterfaces/outfitVariations';

import OutfitItemList from './outfitItemList';
import LikeButton from '../../browse/items/likeButton';

interface Props {
	outfit: Outfit;
}

const OutfitCard: React.FC<Props> = ({ outfit }) => {
	const { data: variations } = useOutfitForVariants(outfit[OutfitParser.ID]);

	return (
		<div className='grid grid-cols-3 gap-3'>
			<div className='bg-gray-400 card flex justify-center items-center relative col-span-2'>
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
			<OutfitItemList variations={variations} />
		</div>
	);
};

export default OutfitCard;
