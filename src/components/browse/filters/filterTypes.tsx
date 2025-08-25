import { Dispatch, SetStateAction } from 'react';

import { GarmentTypes } from '@/models/enums/garmentTypes';

interface Props {
	types: GarmentTypes[];
	setTypes: Dispatch<SetStateAction<GarmentTypes[]>>;
}

const FilterTypes: React.FC<Props> = ({ setTypes, types }) => {
	const garmentTypes = Object.values(GarmentTypes);

	return (
		<div className='flex gap-5 justify-center items-center'>
			{garmentTypes.map((type) => (
				<button className='bg-unselected p-2 text-white rounded-3xl aspect-square w-full flex justify-center items-center text-center'>
					{type}
				</button>
			))}
		</div>
	);
};

export default FilterTypes;
