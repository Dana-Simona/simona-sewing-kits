import {
	Item,
	ItemParser,
} from '@/models/interfaces/dbInterfaces/item';
import CheckoutKit from './checkoutKit';
import useBundle from '@/models/utils/db/useBundle';

interface Props {
	item?: {
		selectedItem: Item;
		selectedSize: string;
	};
}

const CheckoutItem: React.FC<Props> = ({ item }) => {
	const { data: bundle } = useBundle(
		item?.selectedItem[ItemParser.BUNDLE_ID]
	);
	return (
		<div className='flex'>
			{item && bundle && (
				<CheckoutKit
					bundle={bundle}
					selectedKit={item.selectedItem}
					selectedSize={item.selectedSize}
				/>
			)}
		</div>
	);
};

export default CheckoutItem;
