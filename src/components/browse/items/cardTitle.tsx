import {
	ShopItemsBundle,
	ShopItemsBundleParser,
} from '@/models/interfaces/dbInterfaces/shopItemBundle';

interface Props {
	product: ShopItemsBundle;
}

const CardTitle: React.FC<Props> = ({ product }) => {
	const title = product[ShopItemsBundleParser.TITLE];
	const ellipsisTitle = title.slice(0, 15);
	return (
		<div
			className='text-2xl mb-2 font-main text-text-color whitespace-nowrap
				tablet:text-2xl
				pc:text-3xl'
		>
			{ellipsisTitle}...
		</div>
	);
};

export default CardTitle;
