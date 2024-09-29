import Header from '@/commons/header/header';

import Banner from './content/banner';
import Filter from './content/filter/filter';
import SewingKitsItems from './content/sewingKitsItems';
import CustomDialog from '@/commons/backdrop/customDialog';
import FilterScreen from './content/filter/filterScreen/filterScreen';

const sewingKits: React.FC = () => {
	return (
		<>
			<Header />
			<div className='w-full flex flex-col items-center gap-5 pt-5'>
				<Banner />
				<CustomDialog dialogContent={<FilterScreen />} />
				{/* <Filter /> */}
				<SewingKitsItems />
			</div>
		</>
	);
};

export default sewingKits;
