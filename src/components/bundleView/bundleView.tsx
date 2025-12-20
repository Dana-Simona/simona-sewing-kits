'use client';

import { ArrowLeftIcon } from 'lucide-react';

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
import Link from 'next/link';
import { URL_home } from '@/models/utils/urlPaths';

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
						<Link href={URL_home}>
							<Button className='mt-10 ml-10 rounded-full'>
								<ArrowLeftIcon />
							</Button>
						</Link>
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
