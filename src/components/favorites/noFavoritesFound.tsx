import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { URL_exploreOutfits, URL_catalog } from '@/models/utils/urlPaths';

const primaryTitle = 'Nothing in your favorites yet';
const secondaryTitle = "Let's find you something you'll love!";

interface Props {
	isOutfitsTab?: boolean;
}

const NoFavoritesFound: React.FC<Props> = ({ isOutfitsTab }) => {
	return (
		<div className='flex flex-col items-center gap-3 mt-10'>
			<span>{primaryTitle}</span>
			<Link href={isOutfitsTab ? URL_exploreOutfits : URL_catalog}>
				<Button>{secondaryTitle}</Button>
			</Link>
		</div>
	);
};

export default NoFavoritesFound;
