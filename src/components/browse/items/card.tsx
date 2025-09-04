import Link from 'next/link';
import { PropsWithChildren } from 'react';

import { cn } from '@/lib/utils';
import { URL_bundlePagePrefix } from '@/models/utils/urlPaths';
import {
	SewingKitItem,
	SewingKitItemParser,
} from '@/models/interfaces/dbInterfaces/sewingKitItem';

interface Props {
	bundleId: string;
	displayedKit: SewingKitItem | string;
	className?: string;
}

const Card: React.FC<PropsWithChildren & Props> = ({
	bundleId,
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
			href={URL_bundlePagePrefix + bundleId}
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
