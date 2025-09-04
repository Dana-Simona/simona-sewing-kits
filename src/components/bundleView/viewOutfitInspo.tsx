import { Button } from '@/commons/button/button';
import { ShopItemsBundle } from '@/models/interfaces/dbInterfaces/shopItemBundle';

const outfitInspoTitle = 'Outfit inspo';
const createYourOwnOutfit = 'Crate your own outfit';

interface Props {
	bundle: ShopItemsBundle;
}

const ViewOutfitInspo: React.FC<Props> = ({ bundle }) => {
	return (
		<div className='flex flex-col items-center w-full gap-10'>
			<div
				className='flex justify-center items-center flex-col gap-5 w-full
					laptop:flex-row'
			>
				<h3 className='bg-secondaryColor w-full flex justify-center p-5 rounded-full'>
					{outfitInspoTitle}
				</h3>
				<Button>+ {createYourOwnOutfit}</Button>
			</div>
			<div>outfits</div>
		</div>
	);
};

export default ViewOutfitInspo;
