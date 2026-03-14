'use client';
import Link from 'next/link';

import { URL_bundlePagePrefix } from '@/models/utils/urlPaths';
import {
	Bundle,
	BundleParser,
} from '@/models/interfaces/dbInterfaces/bundle';

interface Props {
	bundle: Bundle;
}

const OutfitItem: React.FC<Props> = ({ bundle }) => {
	return (
		<Link
			href={URL_bundlePagePrefix + bundle[BundleParser.ID]}
			className='flex items-center text-white text-center -ml-20 z-40'
		>
			<div className='bg-gray-700 w-14 aspect-square rounded-full' />
			<div className='bg-gray-700 w-16 h-3 -mx-5' />
			<div className='bg-gray-700 p-3 rounded-full w-full'>
				{bundle[BundleParser.TITLE]}
			</div>
		</Link>
	);
};

export default OutfitItem;
