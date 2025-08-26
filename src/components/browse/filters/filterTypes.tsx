import { Dispatch, SetStateAction } from 'react';

import { GarmentTypes } from '@/models/enums/garmentTypes';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';

import FilterTitles from './filterTitles';

const typesTitle = 'Types';

interface Props {
	types: GarmentTypes[];
	setTypes: Dispatch<SetStateAction<GarmentTypes[]>>;
}

const FilterTypes: React.FC<Props> = ({ setTypes, types }) => {
	const garmentTypes = Object.values(GarmentTypes);

	return (
		<div className='flex flex-col justify-center items-center'>
			<FilterTitles
				setFilter={setTypes}
				title={typesTitle}
			/>
			<ToggleGroup
				type='multiple'
				className='flex gap-5 justify-center items-center w-full'
				value={types}
				onValueChange={(value) => setTypes(value as GarmentTypes[])}
			>
				{garmentTypes.map((type) => (
					<ToggleGroupItem
						value={type}
						className='bg-unselected p-2 text-white rounded-3xl aspect-square w-full flex justify-center items-center text-center'
						key={type}
					>
						{type}
					</ToggleGroupItem>
				))}
			</ToggleGroup>
		</div>
	);
};

export default FilterTypes;
