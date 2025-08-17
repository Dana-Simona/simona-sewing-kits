'use client';
import { useEffect, useState } from 'react';

import { emitter } from '@/models/utils/eventEmitter/emitter';
import PcBundleActions, {
	AddToCartProps,
} from '@/components/bundleView/pcBundleActions/pcBundleActions';
import { SewingKitItemParser } from '@/models/interfaces/sewingKitItem';

const BundleViewFooterActions: React.FC = () => {
	const [bundleData, setBundleData] = useState<AddToCartProps>();

	console.log(bundleData?.selectedKit[SewingKitItemParser.COLOR]);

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
				<PcBundleActions
					calculatedPrice={bundleData?.calculatedPrice}
					bundle={bundleData.bundle}
					selectedKit={bundleData.selectedKit}
					selectedSize={bundleData.selectedSize}
					selectedToolsIds={bundleData.selectedToolsIds}
					className='flex w-full flex-row-reverse justify-evenly'
				/>
			)}
		</div>
	);
};

export default BundleViewFooterActions;
