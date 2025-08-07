'use client';
import { useParams } from 'next/navigation';
import { useState, useEffect } from 'react';

import useGetData from '@/models/utils/db/getData';
import { TableNames } from '@/models/interfaces/tableNames';
import {
	SewingKitItem,
	SewingKitItemParser,
} from '@/models/interfaces/sewingKitItem';
import {
	ShopItemsBundle,
	ShopItemsBundleParser,
} from '@/models/interfaces/shopItemBundle';

import ViewSize from './viewSize/viewSize';
import ViewTools from './viewTools';
import ViewColors from './viewColors';
import ViewPicture from './viewPicture';
import ViewGallery from './viewGallery';
import ViewDescription from './viewDescription';
import ViewOutfitInspo from './viewOutfitInspo';
import { fabricToPrice } from '@/models/enums/fabricTypes';

const BundleView: React.FC = () => {
	const bundleId = useParams()?.bundleId;
	const { getData: getBundle, isLoading: isBundleLoading } =
		useGetData<ShopItemsBundle>(TableNames.SHOP_ITEM_BUNDLES);
	const { getData: getKits, isLoading: isKitsLoading } =
		useGetData<SewingKitItem>(TableNames.SEWING_KIT_ITEMS);

	const [bundle, setBundle] = useState<ShopItemsBundle>();
	const [kits, setKits] = useState<SewingKitItem[]>([]);
	const [shownImageSrc, setShownImageSrc] = useState<string>('');

	const [selectedKit, setSelectedKit] = useState<SewingKitItem>(kits[0]);
	const [selectedSize, setSelectedSize] = useState<string>('m');
	const [calcPrice, setCalcPrice] = useState<number>(0);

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
			setSelectedKit(allKitsInBundle[0]);
		};

		getBundleFromURL();
		getAllKitsInBundle();
	}, []);

	useEffect(() => {
		if (bundle) {
			const fabricLengths = bundle[ShopItemsBundleParser.FABRIC_LENGTH];
			const chosenSizeLength =
				Object.entries(fabricLengths).find(
					([size, _]) => size === selectedSize
				)?.[1] ?? fabricLengths.m;
			const fabricType = bundle[ShopItemsBundleParser.FABRIC_TYPE];
			const fabricPrice = fabricToPrice[fabricType] * chosenSizeLength;

			setCalcPrice(fabricPrice);
			// TODO: create emitters to send price to the footer
		}
	}, [selectedSize, bundle]);

	return (
		<>
			{isKitsLoading || isBundleLoading ? (
				<p>loading...</p>
			) : (
				bundle && (
					<div className='mb-20'>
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
						<div className='flex flex-col mx-10 gap-5 -mt-10'>
							<ViewColors
								kits={kits}
								selectedKit={selectedKit}
								setSelectedKit={setSelectedKit}
								setShownImageSrc={setShownImageSrc}
							/>
							{/* <ViewDescription bundle={bundle} /> */}
							<ViewSize
								bundle={bundle}
								setSelectedSize={setSelectedSize}
							/>
							<ViewTools bundle={bundle} />
							<ViewOutfitInspo bundle={bundle} />
							{calcPrice}
						</div>
					</div>
				)
			)}
		</>
	);
};

export default BundleView;
