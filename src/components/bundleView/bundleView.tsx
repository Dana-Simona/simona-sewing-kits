'use client';

import Link from 'next/link';
import { ArrowLeftIcon } from 'lucide-react';

import { URL_home } from '@/models/utils/urlPaths';
import { ShopItemsBundleParser } from '@/models/interfaces/dbInterfaces/shopItemBundle';

import ViewPrice from './viewPrice';
import ViewColors from './viewColors';
import { Button } from '../ui/button';
import ViewItem from './viewItem/viewItem';
import ViewSize from './viewSize/viewSize';
import useBundleView from './useBundleView';
import ViewBackground from './viewBackground';
import ViewTools from './viewTools/viewTools';
import ViewDescription from './viewDescription';
import BundleActions from './pcBundleActions/pcBundleActions';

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
						<Link
							href={URL_home}
							className='absolute mt-10 ml-10 -top-8 -left-8 laptop:top-10 laptop:left-0'
						>
							<Button className='rounded-full' variant={'secondary'}>
								<ArrowLeftIcon />
							</Button>
						</Link>
						<div className='contents laptop:flex laptop:flex-col laptop:gap-4'>
							<div className='laptop:grid laptop:grid-cols-5 laptop:items-center laptop:justify-between laptop:mx-10 laptop:gap-10 pc:px-30'>
								<ViewItem
									bundle={bundle}
									shownImageSrc={shownImageSrc}
									setShownImageSrc={setShownImageSrc}
									kits={kits}
									selectedKit={selectedKit}
									setSelectedKit={setSelectedKit}
									className='laptop:col-span-3 laptop:m-0'
								/>
								<div className='px-15 py-5 flex flex-col gap-5 w-full laptop:col-span-2 laptop:mt-30 pc:mt-0'>
									<ViewDescription
										description={
											bundle[
												ShopItemsBundleParser
													.DESCRIPTION
											]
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
										itemClassName='size-13'
									/>
									<ViewPrice price={calcPrice} />
								</div>
							</div>

							<div className='flex flex-col px-10 w-full gap-10'>
								<BundleActions
									calculatedPrice={calcPrice}
									bundle={bundle}
									selectedKit={selectedKit}
									selectedSize={selectedSize}
									selectedTools={selectedTools}
								/>
								<ViewTools
									selectedTools={selectedTools}
									setSelectedTools={setSelectedTools}
									setAddedToolPrice={setAddedToolPrice}
									tools={tools}
								/>
							</div>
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
