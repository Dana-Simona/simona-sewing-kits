import PcHeader from '@/commons/header/pcHeader/pcHeader';
import PhoneFooter from '@/commons/phoneFooter/phoneFooter';
import FavoritesPage from '@/components/favorites/favoritesPage';

const FavoriteGarments: React.FC = () => {
	return (
		<div className='flex flex-col'>
			<PcHeader />
			<FavoritesPage />
			<PhoneFooter />
		</div>
	);
};

export default FavoriteGarments;
