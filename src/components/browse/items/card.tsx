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
import { PropsWithChildren } from 'react';

interface Props {
	bundle: ShopItemsBundle;
	displayedKit: SewingKitItem | string;
	className?: string;
}

const Card: React.FC<PropsWithChildren & Props> = ({
	bundle,
	displayedKit,
	className,
	children,
}) => {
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
			{children}
		</Link>
	);
};

export default Card;
