'use client';
import { useEffect, useState } from 'react';

import { emitter } from '@/models/utils/eventEmitter/emitter';
import BundleActions, {
	AddToCartProps,
} from '@/components/bundleView/pcBundleActions/pcBundleActions';

const BundleViewFooterActions: React.FC = () => {
	const [bundleData, setBundleData] = useState<AddToCartProps>();

	useEffect(() => {
		const getFooterBundleData = (footerData: AddToCartProps) => {
			setBundleData(footerData);
		};

		emitter.on('footerBundleData', getFooterBundleData);

		return () => {
			emitter.off('footerBundleData', getFooterBundleData);
		};
	}, []);

	return (
		<div className='flex justify-evenly w-full items-center'>
			{bundleData && (
				<BundleActions
					calculatedPrice={bundleData?.calculatedPrice}
					bundle={bundleData.bundle}
					selectedKit={bundleData.selectedKit}
					selectedSize={bundleData.selectedSize}
					selectedTools={bundleData.selectedTools}
					className='flex w-full justify-evenly'
				/>
			)}
		</div>
	);
};

export default BundleViewFooterActions;
