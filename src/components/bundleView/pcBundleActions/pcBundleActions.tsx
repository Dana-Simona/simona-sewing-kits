
import { cn } from '@/lib/utils';
import { Bundle } from '@/models/interfaces/dbInterfaces/bundle';
import {
	Item,
} from '@/models/interfaces/dbInterfaces/item';

import LikeActionButton from './likeActionButton';
import CartActionButton from './cartActionButton';

export interface AddToCartProps {
	calculatedPrice: number;
	bundle: Bundle;
	selectedItem: Item;
	selectedSize: string;
}

interface Props {
	className?: string;
}

const BundleActions: React.FC<AddToCartProps & Props> = ({
	calculatedPrice,
	bundle,
	selectedItem,
	selectedSize,
	className,
}) => {
	return (
		<div
			className={cn(
				'justify-between px-5 items-center flex gap-2 -mx-10 laptop:mx-0 pc:h-16 pc:px-40',
				className,
			)}
		>
			<LikeActionButton selectedItem={selectedItem} />
			<CartActionButton
				bundle={bundle}
				calculatedPrice={calculatedPrice}
				selectedItem={selectedItem}
				selectedSize={selectedSize}
			/>
		</div>
	);
};

export default BundleActions;
