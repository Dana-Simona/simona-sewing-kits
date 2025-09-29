'use client';
import { uniq } from 'lodash';
import { Dispatch, SetStateAction, useEffect, useState } from 'react';

import { cn } from '@/lib/utils';
import {
	ShopItemsBundle,
	ShopItemsBundleParser,
} from '@/models/interfaces/dbInterfaces/shopItemBundle';
import {
	SewingKitItem,
	SewingKitItemParser,
} from '@/models/interfaces/dbInterfaces/sewingKitItem';

interface Props {
	bundle: ShopItemsBundle;
	kits: SewingKitItem[];
	setShownImageSrc: Dispatch<SetStateAction<string>>;
	shownImageSrc: string;
}

const ViewGallery: React.FC<Props> = ({
	bundle,
	kits,
	setShownImageSrc,
	shownImageSrc,
}) => {
	const [srcs, setSrcs] = useState<string[]>(
		bundle[ShopItemsBundleParser.ADDITIONAL_IMAGES_SRC] ?? []
	);

	useEffect(() => {
		kits.forEach((kit) => {
			setSrcs((prev) => uniq([kit[SewingKitItemParser.SRC], ...prev]));
		});
	}, [kits]);

	return (
		<div
			className='col-span-1 p-4 ring-slate-600 ring-1
            		rounded-xl overflow-y-auto min-h-0 flex flex-col gap-3 
					flex-1 h-full laptop:order-1'
		>
			{srcs.map((src) => (
				<button
					onClick={() => setShownImageSrc(src)}
					key={src}
				>
					<img
						className={cn(
							'aspect-square object-cover rounded-lg',
							src === shownImageSrc
								? 'ring-4 ring-select-blue shadow-lg shadow-select-blue/20'
								: 'brightness-50'
						)}
						src={src}
						key={src}
					/>
				</button>
			))}
		</div>
	);
};

export default ViewGallery;
