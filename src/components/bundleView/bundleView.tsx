'use client';

import { ShopItemsBundleParser } from '@/models/interfaces/dbInterfaces/shopItemBundle';

// import ViewColors from './viewColors';
import ViewGallery from './viewGallery';
import ViewPicture from './viewPicture';
import ViewSize from './viewSize/viewSize';
import useBundleView from './useBundleView';
import ViewTools from './viewTools/viewTools';
import ViewOutfitInspo from './viewOutfitInspo';
import PcBundleActions from './pcBundleActions/pcBundleActions';
import ViewTitle from './viewTitle';
import ViewBackground from './viewBackground';
import ViewItem from './viewItem/viewItem';
import { SewingKitItem } from '@/models/interfaces/dbInterfaces/sewingKitItem';
import { SetStateAction } from 'react';
import ViewDescription from './viewDescription';
import ViewColors from './viewColors';
import ViewPrice from './viewPrice';

const BundleView: React.FC = () => {
	const {
		bundle,
		kits,
		shownImageSrc,
		selectedKit,
		selectedSize,
		selectedTools,
		calcPrice,
		isLoading,
		tools,
		setShownImageSrc,
		setSelectedKit,
		setSelectedSize,
		setSelectedTools,
		setAddedToolPrice,
	} = useBundleView();

	return (
		<>
			{isLoading ? (
				<p>loading...</p>
			) : (
				bundle && (
					<div className='mb-32 items-center justify-center overflow-hidden'>
						<ViewBackground shownImageSrc={shownImageSrc} />
						<ViewItem
							bundle={bundle}
							shownImageSrc={shownImageSrc}
							setShownImageSrc={setShownImageSrc}
							kits={kits}
							selectedKit={selectedKit}
							setSelectedKit={setSelectedKit}
						/>
						<div className='m-20 flex flex-col gap-5'>
							<ViewDescription
								description={
									bundle[ShopItemsBundleParser.DESCRIPTION]
								}
							/>
							<ViewSize
								bundle={bundle}
								setSelectedSize={setSelectedSize}
							/>
							<ViewColors
								layout='plain'
								kits={kits}
								selectedKit={selectedKit}
								setSelectedKit={setSelectedKit}
								setShownImageSrc={setShownImageSrc}
							/>
							<ViewPrice price={calcPrice} />
							{/* <PcBundleActions
								calculatedPrice={calcPrice}
								bundle={bundle}
								selectedKit={selectedKit}
								selectedSize={selectedSize}
								selectedTools={selectedTools}
								className='laptop:flex hidden'
							/> */}
							{/* <ViewTools
								selectedTools={selectedTools}
								setSelectedTools={setSelectedTools}
								setAddedToolPrice={setAddedToolPrice}
								tools={tools}
							/> */}
						</div>
						{/* <ViewOutfitInspo
							bundle={bundle}
							selectedKit={selectedKit}
						/> */}
					</div>
				)
			)}
		</>
	);
};

export default BundleView;
