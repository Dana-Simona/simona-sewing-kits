import {
	Bundle,
	BundleParser,
} from '@/models/interfaces/dbInterfaces/bundle';

interface Props {
	product: Bundle;
}

const CardTitle: React.FC<Props> = ({ product }) => {
	const title = product[BundleParser.TITLE];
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
