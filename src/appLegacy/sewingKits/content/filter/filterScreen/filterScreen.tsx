import Carousel from './carousel/carousel';
import GarmentTypes from './garmentTypes/garmentTypes';

const FilterScreen: React.FC = () => {
	return (
		<div className='max-h-full flex flex-col justify-center items-center'>
			<GarmentTypes />
			<Carousel />
		</div>
	);
};

export default FilterScreen;
