'use client';
import { Dispatch, SetStateAction } from 'react';

import { cn } from '@/lib/utils';
import { SewingKitItem } from '@/models/interfaces/dbInterfaces/sewingKitItem';
import {
	ShopItemsBundle,
	ShopItemsBundleParser,
} from '@/models/interfaces/dbInterfaces/shopItemBundle';

import ViewTitle from '../viewTitle';
import ViewColors from '../viewColors';
import ViewGallery from '../viewGallery';
import ViewPicture from '../viewPicture';

interface Props {
	shownImageSrc: string;
	kits: SewingKitItem[];
	bundle: ShopItemsBundle;
	selectedKit: SewingKitItem;
	setShownImageSrc: Dispatch<SetStateAction<string>>;
	setSelectedKit: Dispatch<SetStateAction<SewingKitItem>>;
	className?: string;
}

const ViewItem: React.FC<Props> = ({
	bundle,
	shownImageSrc,
	kits,
	setShownImageSrc,
	selectedKit,
	setSelectedKit,
	className,
}) => {
	return (
		<div
			className={cn(
				'mx-10 flex flex-col gap-5 items-start justify-center laptop:p-10',
				className
			)}
		>
			<ViewTitle title={bundle[ShopItemsBundleParser.TITLE]} />
			<div className='contents laptop:flex laptop:flex-row-reverse w-full laptop:gap-4'>
				<div className='flex flex-col'>
					<ViewColors
						layout='circleDeco'
						kits={kits}
						selectedKit={selectedKit}
						setSelectedKit={setSelectedKit}
						setShownImageSrc={setShownImageSrc}
					>
						<ViewPicture shownImageSrc={shownImageSrc} />
					</ViewColors>
				</div>
				<ViewGallery
					bundle={bundle}
					kits={kits}
					setShownImageSrc={setShownImageSrc}
					shownImageSrc={shownImageSrc}
				/>
			</div>
		</div>
	);
};

export default ViewItem;
