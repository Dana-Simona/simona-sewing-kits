import PcHeader from '@/commons/header/pcHeader/pcHeader';
import PhoneFooter from '@/commons/phoneFooter/phoneFooter';
import BundleView from '@/components/bundleView/bundleView';

const ItemPage: React.FC = () => {
	return (
		<div className='flex flex-col'>
			{/* <img
				src='/layoutReferences/browseItemRef.png'
				className='absolute top-0 left-0 z-60 opacity-100 w-full pc:px-60 hidden laptop:flex'
			/>
			<img
				src='/layoutReferences/browseItemRefPhone.png'
				className='absolute top-0 left-0 z-60 opacity-50 w-full tablet:px-25 flex laptop:hidden'
			/> */}
			<PcHeader />
			<BundleView />
			<PhoneFooter />
		</div>
	);
};

export default ItemPage;
