import Header from '@/commons/header/header';

import Banner from './content/banner';
import Filter from './content/filter';
import SewingKitsItems from './content/sewingKitsItems';
import CustomPagination from '@/commons/pagination/customPagination';

const sewingKits: React.FC = () => {
	return (
		<>
			<Header />
			<div className='w-full flex flex-col items-center gap-5 mt-5'>
				<Banner />
				<Filter />
				<CustomPagination />
				<SewingKitsItems />
				<CustomPagination />
			</div>
		</>
	);
};

export default sewingKits;
