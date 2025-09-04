import { Button } from '@/commons/button/button';
import PcHeader from '@/commons/header/pcHeader/pcHeader';
import PhoneFooter from '@/commons/phoneFooter/phoneFooter';
import { URL_outfitBuilder } from '@/models/utils/urlPaths';
import Link from 'next/link';

const ExploreOutfits: React.FC = () => {
	return (
		<div className='flex flex-col'>
			<PcHeader />
			<Link href={URL_outfitBuilder}>
				<Button>+ build an outfit</Button>
			</Link>
			<PhoneFooter />
		</div>
	);
};

export default ExploreOutfits;
