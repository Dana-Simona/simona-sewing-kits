import Header from '@/commons/header/header';

import Banner from './content/banner';
import Filter from './content/filter/filter';
import SewingKitsItems from './content/sewingKitsItems';
import CustomPagination from '@/commons/pagination/customPagination';

// pc:bg-pink-300
// laptop:bg-purple-300
// tablet:bg-green-600
// 1020:bg-red-400
// phone:bg-blue-300

const sewingKits: React.FC = () => {
	return (
		<>
			<Header />
			<div
				className='w-full flex flex-col items-center gap-5 pt-5'
			>
				<Banner />
				{/* <Filter /> */}
				<SewingKitsItems />
			</div>
		</>
	);
};

export default sewingKits;
