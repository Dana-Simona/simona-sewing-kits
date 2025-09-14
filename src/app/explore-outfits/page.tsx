import Link from 'next/link';

import { Button } from '@/commons/button/button';
import PcHeader from '@/commons/header/pcHeader/pcHeader';
import PhoneFooter from '@/commons/phoneFooter/phoneFooter';
import { URL_outfitBuilder } from '@/models/utils/urlPaths';
import ExploreOutfits from '@/components/exploreOutfits/exploreOutfits';

const ExploreOutfitsPage: React.FC = () => {
	return (
		<div className='flex flex-col'>
			<PcHeader />
			<Link
				href={URL_outfitBuilder}
				className='w-fit'
			>
				<Button>+ build an outfit</Button>
			</Link>
			<ExploreOutfits />
			<PhoneFooter />
		</div>
	);
};

export default ExploreOutfitsPage;
