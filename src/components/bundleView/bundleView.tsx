'use client';

import { ShopItemsBundleParser } from '@/models/interfaces/shopItemBundle';

import ViewColors from './viewColors';
import ViewGallery from './viewGallery';
import ViewPicture from './viewPicture';
import ViewSize from './viewSize/viewSize';
import useBundleView from './useBundleView';
import ViewTools from './viewTools/viewTools';
import ViewOutfitInspo from './viewOutfitInspo';
import PcBundleActions from './pcBundleActions/pcBundleActions';

const BundleView: React.FC = () => {
	const {
		bundle,
		kits,
		shownImageSrc,
		selectedKit,
		selectedSize,
		selectedToolsIds,
		calcPrice,
		isKitsLoading,
		isBundleLoading,
		setShownImageSrc,
		setSelectedKit,
		setSelectedSize,
		setSelectedToolsIds,
		setAddedToolPrice,
	} = useBundleView();

	return (
		<>
			{isKitsLoading || isBundleLoading ? (
				<p>loading...</p>
			) : (
				bundle && (
					<div className='mb-32'>
						<div
							className='mb-20
                        laptop:grid laptop:grid-cols-12 laptop:grid-rows-8 
                        laptop:ml-10'
						>
							<h2
								className='w-full flex justify-center text-3xl mt-10
                            bg-secondaryColor rounded-full font-main pt-2
                            laptop:col-start-1 laptop:col-end-10 
                            laptop:row-start-1 laptop:row-span-1
                            laptop:h-full laptop:mt-0 laptop:items-center'
							>
								{bundle[ShopItemsBundleParser.TITLE]}
							</h2>
							<div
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
							<div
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
									<ViewSize
										bundle={bundle}
										setSelectedSize={setSelectedSize}
									/>
									<PcBundleActions
										calculatedPrice={calcPrice}
										bundle={bundle}
										selectedKit={selectedKit}
										selectedSize={selectedSize}
										selectedToolsIds={selectedToolsIds}
										className='laptop:flex hidden'
									/>
								</div>
								<ViewTools
									bundle={bundle}
									selectedToolsIds={selectedToolsIds}
									setSelectedToolsIds={setSelectedToolsIds}
									setAddedToolPrice={setAddedToolPrice}
								/>
							</div>
						</div>
						<ViewOutfitInspo bundle={bundle} />
					</div>
				)
			)}
		</>
	);
};

export default BundleView;
