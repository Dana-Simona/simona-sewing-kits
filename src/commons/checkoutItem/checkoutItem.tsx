import { Tools } from '@/models/interfaces/dbInterfaces/tools';
import {
	SewingKitItem,
	SewingKitItemParser,
} from '@/models/interfaces/dbInterfaces/sewingKitItem';
import CheckoutKit from './checkoutKit';
import CheckoutTool from './checkoutTool';
import useBundle from '@/models/utils/db/useBundle';

interface Props {
	kit?: {
		selectedKit: SewingKitItem;
		selectedSize: string;
	};
	tool?: Tools;
}

const CheckoutItem: React.FC<Props> = ({ kit, tool }) => {
	const { data: bundle } = useBundle(
		kit?.selectedKit[SewingKitItemParser.BUNDLE_ID]
	);
	return (
		<div className='flex'>
			{kit && bundle && (
				<CheckoutKit
					bundle={bundle}
					selectedKit={kit.selectedKit}
					selectedSize={kit.selectedSize}
				/>
			)}
			{tool && <CheckoutTool tool={tool} />}
		</div>
	);
};

export default CheckoutItem;
