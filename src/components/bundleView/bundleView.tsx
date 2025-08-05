'use client';
import { useParams } from 'next/navigation';
import { useState, useEffect } from 'react';

import useGetData from '@/models/utils/db/getData';
import { TableNames } from '@/models/interfaces/tableNames';
import {
	SewingKitItem,
	SewingKitItemParser,
} from '@/models/interfaces/sewingKitItem';
import { ShopItemsBundle } from '@/models/interfaces/shopItemBundle';

import ViewSize from './viewSize';
import ViewTools from './viewTools';
import ViewColors from './viewColors';
import ViewPicture from './viewPicture';
import ViewGallery from './viewGallery';
import ViewDescription from './viewDescription';
import ViewOutfitInspo from './viewOutfitInspo';

const BundleView: React.FC = () => {
	const bundleId = useParams()?.bundleId;
	const { getData: getBundle } = useGetData<ShopItemsBundle>(
		TableNames.SHOP_ITEM_BUNDLES
	);
	const { getData: getKits } = useGetData<SewingKitItem>(
		TableNames.SEWING_KIT_ITEMS
	);
	const [bundle, setBundle] = useState<ShopItemsBundle>();
	const [kits, setKits] = useState<SewingKitItem[]>([]);
	const [shownImageSrc, setShownImageSrc] = useState<string>('');

	useEffect(() => {
		const getBundleFromURL = async () => {
			const dbBundle = await getBundle({ where: { id: bundleId } });
			setBundle(dbBundle[0]);
		};

		const getAllKitsInBundle = async () => {
			const allKitsInBundle = await getKits({
				where: { [SewingKitItemParser.BUNDLE_ID]: bundleId },
			});
			setKits(allKitsInBundle);
		};

		getBundleFromURL();
		getAllKitsInBundle();
	}, []);

	return (
		<>
			{bundle && (
				<div>
					<div className='grid grid-cols-4 gap-5 m-5 h-[95vh]'>
						<ViewPicture
							bundle={bundle}
							shownImageSrc={shownImageSrc}
						/>
						<ViewGallery
							bundle={bundle}
							kits={kits}
							setShownImageSrc={setShownImageSrc}
							shownImageSrc={shownImageSrc}
						/>
					</div>
					<ViewColors bundle={bundle} />
					<ViewDescription bundle={bundle} />
					<ViewSize bundle={bundle} />
					<ViewTools bundle={bundle} />
					<ViewOutfitInspo bundle={bundle} />
				</div>
			)}
		</>
	);
};

export default BundleView;
