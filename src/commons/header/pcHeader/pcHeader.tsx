import Link from 'next/link';

import Account from '../account';
import HeaderActions from '../headerActions/headerActions';

const PcHeader: React.FC = () => {
	return (
		<header className='hidden laptop:flex w-full justify-between sticky top-0 bg-background-main p-2 z-50 text-text-color drop-shadow-glow'>
			<div>
				<Link href={'/'}>Logo</Link>
				<div>menu</div>
			</div>
			<HeaderActions />
			<div>
				<div>favorites</div>
				<div>cart</div>
				<Account />
			</div>
		</header>
	);
};

export default PcHeader;
