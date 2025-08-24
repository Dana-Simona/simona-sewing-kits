import PcHeader from '@/commons/header/pcHeader/pcHeader';
import PhoneFooter from '@/commons/phoneFooter/phoneFooter';
import FavoritesPage from '@/components/favorites/favoritesPage';

const FavoriteOutfits: React.FC = () => {
	return (
		<div className='flex flex-col'>
			<PcHeader />
			<FavoritesPage />
			<PhoneFooter />
		</div>
	);
};

export default FavoriteOutfits;
