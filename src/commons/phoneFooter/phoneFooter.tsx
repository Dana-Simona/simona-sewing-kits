'use client';
import { usePathname } from 'next/navigation';

import { URL_bundlePagePrefix } from '@/models/utils/urlPaths';

import MainFooterActions from './mainFooterActions';
import BundleViewFooterActions from './bundleViewFooterActions';

const PhoneFooter: React.FC = () => {
	const pathName = usePathname();

	const isPageBundleView = pathName?.includes(URL_bundlePagePrefix);

	const renderFooter = () => {
		if (isPageBundleView) {
			return <BundleViewFooterActions />;
		} else {
			return <MainFooterActions />;
		}
	};

	return (
		<div
			className='flex fixed bottom-0 bg-background-main w-full h-16 
                justify-center items-center rounded-t-3xl shadow-[-1px_-3px_20px_4px_rgba(0,0,0,0.25)]
				laptop:hidden'
		>
			{renderFooter()}
		</div>
	);
};

export default PhoneFooter;
