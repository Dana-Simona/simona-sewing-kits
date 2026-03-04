
import { cn } from '@/lib/utils';
import { Tools } from '@/models/interfaces/dbInterfaces/tools';
import { ShopItemsBundle } from '@/models/interfaces/dbInterfaces/shopItemBundle';
import {
	SewingKitItem,
} from '@/models/interfaces/dbInterfaces/sewingKitItem';

import LikeActionButton from './likeActionButton';
import CartActionButton from './cartActionButton';

export interface AddToCartProps {
	calculatedPrice: number;
	bundle: ShopItemsBundle;
	selectedKit: SewingKitItem;
	selectedSize: string;
	selectedTools: Tools[];
}

interface Props {
	className?: string;
}

const BundleActions: React.FC<AddToCartProps & Props> = ({
	calculatedPrice,
	bundle,
	selectedKit,
	selectedSize,
	selectedTools,
	className,
}) => {
	return (
		<div
			className={cn(
				'justify-between px-5 items-center flex gap-2 -mx-10 laptop:mx-0 pc:h-16 pc:px-40',
				className,
			)}
		>
			<LikeActionButton selectedKit={selectedKit} />
			<CartActionButton
				bundle={bundle}
				calculatedPrice={calculatedPrice}
				selectedKit={selectedKit}
				selectedSize={selectedSize}
				selectedTools={selectedTools}
			/>
		</div>
	);
};

export default BundleActions;
