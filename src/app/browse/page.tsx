import Banner from '@/components/browse/banner';
import Filters from '@/components/browse/filters/filters';
import PcHeader from '@/commons/header/pcHeader/pcHeader';
import BrowseItems from '@/components/browse/browseItems';
import PhoneFooter from '@/commons/phoneFooter/phoneFooter';

const Browse: React.FC = () => {
	return (
		<div className='flex flex-col'>
			<PcHeader />
			<Banner />
			<Filters />
			<BrowseItems />
			<PhoneFooter />
		</div>
	);
};

export default Browse;
