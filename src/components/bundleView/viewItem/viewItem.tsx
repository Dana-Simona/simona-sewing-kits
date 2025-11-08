'use client';
import { Dispatch, SetStateAction } from 'react';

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
}

const ViewItem: React.FC<Props> = ({
	bundle,
	shownImageSrc,
	kits,
	setShownImageSrc,
	selectedKit,
	setSelectedKit,
}) => {
	return (
		<div className='my-5 mx-10 flex flex-col gap-5 items-start justify-center'>
			<ViewTitle title={bundle[ShopItemsBundleParser.TITLE]} />
			<ViewColors
				layout='circleDeco'
				kits={kits}
				selectedKit={selectedKit}
				setSelectedKit={setSelectedKit}
				setShownImageSrc={setShownImageSrc}
			>
				<ViewPicture shownImageSrc={shownImageSrc} />
			</ViewColors>
			<ViewGallery
				bundle={bundle}
				kits={kits}
				setShownImageSrc={setShownImageSrc}
				shownImageSrc={shownImageSrc}
			/>
		</div>
	);
};

export default ViewItem;
