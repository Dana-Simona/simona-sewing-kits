import {
	ShopItemsBundle,
	ShopItemsBundleParser,
} from '@/models/interfaces/dbInterfaces/shopItemBundle';

import Card from '../browse/items/card';

interface Props {
	bundle: ShopItemsBundle;
	shownImageSrc: string;
}
const ViewPicture: React.FC<Props> = ({ bundle, shownImageSrc }) => {
	return (
		<div className='col-span-3 p-5 pr-0 flex-1 h-full laptop:p-0 laptop:order-2'>
			<Card
				bundleId={bundle[ShopItemsBundleParser.ID]}
				displayedKit={shownImageSrc}
			/>
		</div>
	);
};

export default ViewPicture;
