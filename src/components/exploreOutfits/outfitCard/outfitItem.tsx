'use client';
import Link from 'next/link';

import { URL_bundlePagePrefix } from '@/models/utils/urlPaths';
import {
	ShopItemsBundle,
	ShopItemsBundleParser,
} from '@/models/interfaces/dbInterfaces/shopItemBundle';

interface Props {
	bundle: ShopItemsBundle;
}

const OutfitItem: React.FC<Props> = ({ bundle }) => {
	return (
		<Link
			href={URL_bundlePagePrefix + bundle[ShopItemsBundleParser.ID]}
			className='flex items-center text-white text-center -ml-20 z-50'
		>
			<div className='bg-gray-700 w-14 aspect-square rounded-full' />
			<div className='bg-gray-700 w-16 h-3 -mx-5' />
			<div className='bg-gray-700 p-3 rounded-full w-full'>
				{bundle[ShopItemsBundleParser.TITLE]}
			</div>
		</Link>
	);
};

export default OutfitItem;
