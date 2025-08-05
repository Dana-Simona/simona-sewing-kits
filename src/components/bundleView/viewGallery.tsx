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
			className='col-span-1 p-4 ring-slate-600 ring-1
            rounded-xl my-5 overflow-y-auto h-[89.5%] flex flex-col gap-3'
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
