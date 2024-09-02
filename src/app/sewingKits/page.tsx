import Header from '@/commons/header/header';

import Banner from './content/banner';
import Filter from './content/filter/filter';
import SewingKitsItems from './content/sewingKitsItems';
import CustomPagination from '@/commons/pagination/customPagination';

const sewingKits: React.FC = () => {
	return (
		<>
			<Header />
			<div className='w-full flex flex-col items-center gap-5 mt-5'>
				<Banner />
				<Filter />
				<SewingKitsItems />
			</div>
		</>
	);
};

export default sewingKits;
