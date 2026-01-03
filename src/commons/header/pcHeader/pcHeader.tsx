import Link from 'next/link';

import Account from '../account';
import HeaderActions from '../headerActions/headerActions';
import { URL_cart, URL_favorite_kits } from '@/models/utils/urlPaths';
import { HeartIcon, LoaderPinwheelIcon, ShoppingCartIcon } from 'lucide-react';

const PcHeader: React.FC = () => {
	return (
		<header className='hidden laptop:flex w-full justify-between sticky top-0 bg-background-main p-2 z-50 text-text-color drop-shadow-glow laptop:items-center laptop:px-10'>
			<div>
				<Link href={'/'}>
					<LoaderPinwheelIcon className='scale-120' />
				</Link>
			</div>
			<HeaderActions />
			<div className='flex gap-20 items-center '>
				<div className='flex gap-3'>
					<Link href={URL_favorite_kits}>
						<HeartIcon />
					</Link>
					<Link href={URL_cart}>
						<ShoppingCartIcon />
					</Link>
				</div>
				<Account />
			</div>
		</header>
	);
};

export default PcHeader;
