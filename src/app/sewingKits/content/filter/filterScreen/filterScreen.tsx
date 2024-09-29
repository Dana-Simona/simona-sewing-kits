import { chunk } from 'lodash';

import { GarmentTypes } from '@/models/enums/garmentTypes';

import Carousel from './carousel/carousel';
import GarmentTypesChips from './garmentTypesChips';

const FilterScreen: React.FC = () => {
	const allGarmentTypes = Object.values(GarmentTypes);
	const chunkedGarmentTypes = chunk(allGarmentTypes, 3);

	return (
		<div className='max-h-full'>
			<div className='flex justify-between flex-col gap-5'>
				{chunkedGarmentTypes.map((garmentTypeChunk) => (
					<div className='flex justify-center gap-5' key={garmentTypeChunk[0]}>
						{garmentTypeChunk.map((garmentType) => (
							<GarmentTypesChips typeName={garmentType} key={garmentType} />
						))}
					</div>
				))}
			</div>
			<Carousel />
		</div>
	);
};

export default FilterScreen;
