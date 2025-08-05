import Link from 'next/link';

import { URL_bundlePagePrefix } from '@/models/utils/urlPaths';
import {
	SewingKitItem,
	SewingKitItemParser,
} from '@/models/interfaces/sewingKitItem';
import {
	ShopItemsBundle,
	ShopItemsBundleParser,
} from '@/models/interfaces/shopItemBundle';

interface Props {
	bundle: ShopItemsBundle;
	displayedKit: SewingKitItem | string;
}

const Card: React.FC<Props> = ({ bundle, displayedKit }) => {
	const shownSrc =
		typeof displayedKit === 'string'
			? displayedKit
			: displayedKit?.[SewingKitItemParser.SRC];

	return (
		<Link
			href={URL_bundlePagePrefix + bundle[ShopItemsBundleParser.ID]}
			className='w-full'
		>
			<img
				src={shownSrc}
				className='card'
			/>
		</Link>
	);
};

export default Card;
