import { chunk } from 'lodash';

import { GarmentTypes as AllGarments } from '@/models/enums/garmentTypes';

import GarmentTypesChips from './garmentTypesChips';

const GarmentTypes: React.FC = () => {
	const allGarmentTypes = Object.values(AllGarments);
	const chunkedGarmentTypes = chunk(allGarmentTypes, 3);

	return (
		<div className='flex justify-between flex-col gap-5'>
			{chunkedGarmentTypes.map((garmentTypeChunk) => (
				<div className='flex justify-center gap-5' key={garmentTypeChunk[0]}>
					{garmentTypeChunk.map((garmentType) => (
						<GarmentTypesChips typeName={garmentType} key={garmentType} />
					))}
				</div>
			))}
		</div>
	);
};

export default GarmentTypes;
