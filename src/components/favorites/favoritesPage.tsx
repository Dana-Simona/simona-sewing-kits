import FavoriteGroups from './favoritesGroupToggle';

const favoritesTitle = 'Favorites <3';
const FavoritesPage: React.FC = () => {
	return (
		<div className='p-10 flex flex-col gap-5'>
			<h2 className='w-full bg-primary-color text-center p-3 rounded-full'>
				{favoritesTitle}
			</h2>
			<FavoriteGroups />
		</div>
	);
};

export default FavoritesPage;
