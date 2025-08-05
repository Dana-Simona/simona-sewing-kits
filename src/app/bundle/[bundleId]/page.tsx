import PcHeader from '@/commons/header/pcHeader/pcHeader';
import PhoneFooter from '@/commons/phoneFooter/phoneFooter';
import BundleView from '@/components/bundleView/bundleView';

const ItemPage: React.FC = () => {
	return (
		<div className='flex flex-col'>
			<PcHeader />
			<BundleView />
			<PhoneFooter />
		</div>
	);
};

export default ItemPage;
