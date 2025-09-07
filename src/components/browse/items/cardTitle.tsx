import {
	ShopItemsBundle,
	ShopItemsBundleParser,
} from '@/models/interfaces/dbInterfaces/shopItemBundle';

interface Props {
	product: ShopItemsBundle;
}

const CardTitle: React.FC<Props> = ({ product }) => {
	const title = product[ShopItemsBundleParser.TITLE];
	return (
		<div
			className='text-2xl mb-2
	tablet:text-xl
	pc:text-5xl'
		>
			{title}
		</div>
	);
};

export default CardTitle;
