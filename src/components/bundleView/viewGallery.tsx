'use client';
import { Dispatch, SetStateAction, useEffect, useState } from 'react';

import {
	ShopItemsBundle,
	ShopItemsBundleParser,
} from '@/models/interfaces/shopItemBundle';
import {
	SewingKitItem,
	SewingKitItemParser,
} from '@/models/interfaces/sewingKitItem';
import { uniq } from 'lodash';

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
		setShownImageSrc(srcs[0]);
	}, [kits]);

	return (
		<div
			className='rounded-xl w-36 mt-10 ring-slate-600 ring-1 flex flex-col 
                justify-start items-center gap-3 aspect-[1/5] overflow-y-scroll p-3 mr-5'
		>
			{srcs.map((src) => (
				<button
					onClick={() => setShownImageSrc(src)}
					key={src}
				>
					<img
						className={`aspect-square object-cover rounded-lg 
                        ${
							src === shownImageSrc
								? 'ring-4 ring-selectBlue shadow-lg shadow-selectBlue/20'
								: 'brightness-50'
						}`}
						src={src}
						key={src}
					/>
				</button>
			))}
		</div>
	);
};

export default ViewGallery;
