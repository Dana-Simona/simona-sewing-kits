import Header from '@/commons/header/header';

import Banner from './content/banner';
import SewingKitsShop from './sewingKitsShop/sewingKitsShop';

const sewingKits: React.FC = () => {
	return (
		<>
			<Header />
			<div className='flex flex-col items-center justify-center gap-5 pt-5'>
				<Banner />
				<SewingKitsShop />
			</div>
		</>
	);
};

export default sewingKits;
