import Link from 'next/link';
import { motion } from 'framer-motion';

import { cn } from '@/lib/utils';
import { URL_bundlePagePrefix } from '@/models/utils/urlPaths';
import {
	Item,
	ItemParser,
} from '@/models/interfaces/dbInterfaces/item';

interface Props {
	bundleId: string;
	displayedItem: Item | string;
	titleComponent?: React.ReactElement;
	footerComponent?: React.ReactElement;
	className?: string;
}

const Card: React.FC<Props> = ({
	bundleId,
	displayedItem,
	className,
	footerComponent,
	titleComponent,
}) => {
	const shownSrc =
		typeof displayedItem === 'string'
			? displayedItem
			: displayedItem?.[ItemParser.SRC];

	return (
		<div className='w-full relative flex flex-col justify-center items-center overflow-hidden'>
			<img
				src={shownSrc}
				className='opacity-25 card w-full h-full shadow-2xl'
			/>
			<div className='absolute w-full flex flex-col justify-evenly items-center h-full'>
				{titleComponent}
				<Link
					href={URL_bundlePagePrefix + bundleId}
					className='w-[75%]'
				>
					<motion.img
						src={shownSrc}
						className={cn('shadow-2xl card', className)}
					/>
				</Link>
				{footerComponent}
			</div>
		</div>
	);
};

export default Card;
