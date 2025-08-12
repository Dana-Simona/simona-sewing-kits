'use client';
import { useParams } from 'next/navigation';
import { useState, useEffect } from 'react';

import useGetData from '@/models/utils/db/getData';
import { fabricToPrice } from '@/models/enums/fabricTypes';
import { TableNames } from '@/models/interfaces/tableNames';
import { emitter } from '@/models/utils/eventEmitter/emitter';
import {
	SewingKitItem,
	SewingKitItemParser,
} from '@/models/interfaces/sewingKitItem';
import {
	ShopItemsBundle,
	ShopItemsBundleParser,
} from '@/models/interfaces/shopItemBundle';

import ViewColors from './viewColors';
import ViewGallery from './viewGallery';
import ViewPicture from './viewPicture';
import ViewSize from './viewSize/viewSize';
import ViewTools from './viewTools/viewTools';
import ViewOutfitInspo from './viewOutfitInspo';
import PcBundleActions from './pcBundleActions/pcBundleActions';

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
	const [selectedToolsIds, setSelectedToolsIds] = useState<string[]>([]);
	const [addedToolPrice, setAddedToolPrice] = useState<number>(0);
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
					// @ts-ignore
				)?.[1] ?? fabricLengths[selectedSize];
			const fabricType = bundle[ShopItemsBundleParser.FABRIC_TYPE];
			const fabricPrice = fabricToPrice[fabricType] * chosenSizeLength;

			const priceWithTools = fabricPrice + addedToolPrice;

			setCalcPrice(priceWithTools);
			emitter.emit('price', { price: priceWithTools });
		}
	}, [selectedSize, bundle, selectedToolsIds]);

	return (
		<>
			{isKitsLoading || isBundleLoading ? (
				<p>loading...</p>
			) : (
				bundle && (
					<div
						className='mb-20
							laptop:grid laptop:grid-cols-12 laptop:grid-rows-8 
							laptop:ml-10'
					>
						<h2
							className='w-full flex justify-center text-3xl mt-10
								bg-titleGreen rounded-full font-main pt-2
								laptop:col-start-1 laptop:col-end-10 
								laptop:row-start-1 laptop:row-span-1
								laptop:h-full laptop:mt-0 laptop:items-center'
						>
							{bundle[ShopItemsBundleParser.TITLE]}
						</h2>
						<div //pic + gallery
							className='grid grid-cols-4 gap-5 m-5
								justify-center items-center aspect-[4/3]
								laptop:col-span-5 laptop:mx-0
								laptop:row-start-2 laptop:row-span-full'
						>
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
						<div //colors + size + tools
							className='flex flex-col mx-10 gap-5 -mt-5
								laptop:contents'
						>
							<ViewColors
								kits={kits}
								selectedKit={selectedKit}
								setSelectedKit={setSelectedKit}
								setShownImageSrc={setShownImageSrc}
							/>
							<div
								className='contents laptop:flex laptop:flex-col laptop:col-span-3
									laptop:row-start-2 laptop:row-span-4 laptop:mx-5 laptop:mt-8
									laptop:justify-between'
							>
								{/* <ViewDescription bundle={bundle} /> */}
								<ViewSize
									bundle={bundle}
									setSelectedSize={setSelectedSize}
								/>
								<PcBundleActions calculatedPrice={calcPrice} />
							</div>
							<ViewTools
								bundle={bundle}
								selectedToolsIds={selectedToolsIds}
								setSelectedToolsIds={setSelectedToolsIds}
								setAddedToolPrice={setAddedToolPrice}
							/>
							<ViewOutfitInspo bundle={bundle} />
						</div>
					</div>
				)
			)}
		</>
	);
};

export default BundleView;
