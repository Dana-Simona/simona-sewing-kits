import PhoneFooter from '@/commons/phoneFooter/phoneFooter';
import Banner from '@/components/browse/banner';
import Filters from '@/components/browse/filters';
import BrowseItems from '@/components/browse/browseItems';

const Browse: React.FC = () => {
	return (
		<div className='flex flex-col'>
			<Banner />
			<Filters />
			<BrowseItems />
			<PhoneFooter />
		</div>
	);
};

export default Browse;
