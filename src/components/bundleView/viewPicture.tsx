import { ShopItemsBundle } from '@/models/interfaces/shopItemBundle';

import Card from '../browse/items/card';

interface Props {
	bundle: ShopItemsBundle;
	shownImageSrc: string;
}
const ViewPicture: React.FC<Props> = ({ bundle, shownImageSrc }) => {
	return (
		<div className='w-full h-full m-5 mr-0'>
			<Card
				bundle={bundle}
				displayedKit={shownImageSrc}
			/>
		</div>
	);
};

export default ViewPicture;
