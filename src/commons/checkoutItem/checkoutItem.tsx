import Card from '@/components/browse/items/card';
import { cn } from '@/lib/utils';
import { ParseColorGradientsToClass } from '@/models/enums/colors';
import {
	SewingKitItem,
	SewingKitItemParser,
} from '@/models/interfaces/sewingKitItem';
import {
	ShopItemsBundle,
	ShopItemsBundleParser,
} from '@/models/interfaces/shopItemBundle';

interface Props {
	calculatedPrice: number;
	bundle: ShopItemsBundle;
	selectedKit: SewingKitItem;
	selectedSize: string;
	selectedToolsIds: string[];
}

const CheckoutItem: React.FC<Props> = ({
	calculatedPrice,
	bundle,
	selectedKit,
	selectedSize,
	selectedToolsIds,
}) => {
	return (
		<div className='flex gap-1 w-full p-5'>
			<Card
				bundle={bundle}
				displayedKit={selectedKit[SewingKitItemParser.SRC]}
				className='aspect-square'
			/>
			<div
				className={cn(
					'w-1/12 rounded-full',
					ParseColorGradientsToClass[
						selectedKit[SewingKitItemParser.COLOR]
					]
				)}
			/>
			<div className='flex flex-col gap-5 w-full'>
				<span>{bundle[ShopItemsBundleParser.TITLE]}</span>
				<span>{selectedKit[SewingKitItemParser.COLOR]}</span>
				<span>{selectedSize.toUpperCase()}</span>
			</div>
		</div>
	);
};

export default CheckoutItem;
