import { Tools } from '@/models/interfaces/tools';
import { SewingKitItem } from '@/models/interfaces/sewingKitItem';
import { ShopItemsBundle } from '@/models/interfaces/shopItemBundle';
import CheckoutKit from './checkoutKit';
import CheckoutTool from './checkoutTool';

interface Props {
	kit?: {
		bundle: ShopItemsBundle;
		selectedKit: SewingKitItem;
		selectedSize: string;
	};
	tool?: Tools;
}

const CheckoutItem: React.FC<Props> = ({ kit, tool }) => {
	return (
		<div className='flex'>
			{kit && (
				<CheckoutKit
					bundle={kit.bundle}
					selectedKit={kit.selectedKit}
					selectedSize={kit.selectedSize}
				/>
			)}
			{tool && <CheckoutTool tool={tool} />}
		</div>
	);
};

export default CheckoutItem;
