'use client';

import Link from 'next/link';
import { ArrowLeftIcon } from 'lucide-react';

import { URL_catalog } from '@/models/utils/urlPaths';
import { BundleParser } from '@/models/interfaces/dbInterfaces/bundle';

import ViewPrice from './viewPrice';
import ViewColors from './viewColors';
import { Button } from '../ui/button';
import ViewItem from './viewItem/viewItem';
import ViewSize from './viewSize/viewSize';
import useBundleView from './useBundleView';
import ViewBackground from './viewBackground';
import ViewDescription from './viewDescription';
import BundleActions from './pcBundleActions/pcBundleActions';

const BundleView: React.FC = () => {
	const {
		bundle,
		items,
		shownImageSrc,
		selectedItems,
		selectedSize,
		calcPrice,
		isLoading,
		setShownImageSrc,
		setSelectedItems,
		setSelectedSize,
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
							href={URL_catalog}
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
									items={items}
									selectedItems={selectedItems}
									setSelectedItems={setSelectedItems}
									className='laptop:col-span-3 laptop:m-0'
								/>
								<div className='px-15 py-5 flex flex-col gap-5 w-full laptop:col-span-2 laptop:mt-30 pc:mt-0'>
									<ViewDescription
										description={
											bundle[
												BundleParser
													.DESCRIPTION
											]
										}
									/>
									<ViewSize
										setSelectedSize={setSelectedSize}
									/>
									<ViewColors
										layout='plain'
										items={items}
										selectedItems={selectedItems}
										setSelectedItems={setSelectedItems}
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
									selectedItem={selectedItems}
									selectedSize={selectedSize}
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
