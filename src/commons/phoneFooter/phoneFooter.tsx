'use client';
import { usePathname } from 'next/navigation';

import { URL_bundlePagePrefix } from '@/models/utils/urlPaths';

import MainFooterActions from './mainFooterActions';
import BundleViewFooterActions from './bundleViewFooterActions';
import { useEffect } from 'react';
import { emitter } from '@/models/utils/eventEmitter/emitter';

const PhoneFooter: React.FC = () => {
	const pathName = usePathname();

	const isPageBundleView = pathName?.includes(URL_bundlePagePrefix);
	return (
		<div
			className='flex fixed bottom-0 bg-backgroundMain w-full h-16 
                justify-center items-center rounded-t-3xl shadow-[-1px_-3px_20px_4px_rgba(0,0,0,0.25)]
				laptop:hidden'
		>
			{isPageBundleView ? (
				<BundleViewFooterActions />
			) : (
				<MainFooterActions />
			)}
		</div>
	);
};

export default PhoneFooter;
