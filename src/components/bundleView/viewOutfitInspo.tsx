import { ShopItemsBundle } from '@/models/interfaces/shopItemBundle';

interface Props {
	bundle: ShopItemsBundle;
}

const ViewOutfitInspo: React.FC<Props> = ({ bundle }) => {
	return <div className='laptop:hidden'>outfit inspo</div>;
};

export default ViewOutfitInspo;
