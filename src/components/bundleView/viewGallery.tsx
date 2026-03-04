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
		<div className='p-2 ring-2 ring-primary-color/50 rounded-3xl laptop:w-[10vw] laptop:min-w-32 flex justify-center laptop:h-fit'>
			<div
				className='p-1 ring-primary-color/80 ring-2
					rounded-2xl overflow-y-auto min-h-0 flex flex-row flex-1 w-full gap-3
					laptop:flex-col laptop:p-2 laptop:h-fit'
			>
				{srcs.map((src) => (
					<button
						className='aspect-square h-full w-full max-w-[20vw] cursor-pointer laptop:flex laptop:justify-center laptop:items-center laptop:h-fit'
						onClick={() => setShownImageSrc(src)}
						key={src}
					>
						<img
							className={cn(
								'aspect-square object-cover rounded-xl transition-all max-h-20 laptop:max-h-none',
								src === shownImageSrc
									? 'ring-2 ring-white shadow-lg drop-shadow-glow scale-105'
									: 'brightness-50'
							)}
							src={src}
							key={src}
						/>
					</button>
				))}
			</div>
		</div>
	);
};

export default ViewGallery;
