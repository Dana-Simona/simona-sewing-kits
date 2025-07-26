import Header from '@/commons/header/header';

import Banner from './content/banner';
import SewingKitsShop from './sewingKitsShop/sewingKitsShop';
import TestPage1 from '@/components/testPage/testPage1';
import TestPage from '@/components/testPage/testPage';

const sewingKits: React.FC = () => {
	return (
		<>
			<Header />
			<div className='flex flex-col items-center justify-center gap-5 pt-5'>
				<Banner />
				<SewingKitsShop />
				{/* <TestPage /> */}
			</div>
		</>
	);
};

export default sewingKits;
