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
						{/* <div className='mb-20'>
							<ViewTitle
								title={bundle[ShopItemsBundleParser.TITLE]}
							/>
							<div
								className='grid grid-cols-4 gap-5 m-5
                            justify-center items-center aspect-4/3'
							>
								<ViewPicture shownImageSrc={shownImageSrc} />
								<ViewGallery
									bundle={bundle}
									kits={kits}
									setShownImageSrc={setShownImageSrc}
									shownImageSrc={shownImageSrc}
								/>
							</div>
							<div className='flex flex-col mx-10 gap-5 -mt-5'>
								<ViewColors
									kits={kits}
									selectedKit={selectedKit}
									setSelectedKit={setSelectedKit}
									setShownImageSrc={setShownImageSrc}
								/>
								<ViewSize
									bundle={bundle}
									setSelectedSize={setSelectedSize}
								/>
								<PcBundleActions
									calculatedPrice={calcPrice}
									bundle={bundle}
									selectedKit={selectedKit}
									selectedSize={selectedSize}
									selectedTools={selectedTools}
									className='laptop:flex hidden'
								/>
								<ViewTools
									selectedTools={selectedTools}
									setSelectedTools={setSelectedTools}
									setAddedToolPrice={setAddedToolPrice}
									tools={tools}
								/>
							</div>
						</div> */}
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
