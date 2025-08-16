import Link from 'next/link';

import { cn } from '@/lib/utils';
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
	className?: string;
}

const Card: React.FC<Props> = ({ bundle, displayedKit, className }) => {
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
				className={cn('card', className)}
			/>
		</Link>
	);
};

export default Card;
