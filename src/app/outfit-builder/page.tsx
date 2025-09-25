import PcHeader from '@/commons/header/pcHeader/pcHeader';
import PhoneFooter from '@/commons/phoneFooter/phoneFooter';
import OutfitBuilder from '@/components/outfitBuilder/outfitBuilder';

const OutfitBuilderPage: React.FC = () => {
	return (
		<div className='flex flex-col h-[90vh]'>
			<PcHeader />
			<OutfitBuilder />
			<PhoneFooter />
		</div>
	);
};

export default OutfitBuilderPage;
