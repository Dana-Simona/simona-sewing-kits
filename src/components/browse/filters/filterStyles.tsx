import { Dispatch, SetStateAction } from 'react';

import { GarmentStyles } from '@/models/enums/garmentStyles';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';

import FilterTitles from './filterTitles';

const stylesTitle = 'Styles';

interface Props {
	styles: GarmentStyles[];
	setStyles: Dispatch<SetStateAction<GarmentStyles[]>>;
}

const FilterStyles: React.FC<Props> = ({ setStyles, styles }) => {
	const garmentTypes = Object.values(GarmentStyles);

	return (
		<div className='flex flex-col justify-center items-center'>
			<FilterTitles
				setFilter={setStyles}
				title={stylesTitle}
			/>
			<ToggleGroup
				type='multiple'
				className='flex flex-wrap gap-5 justify-center items-center w-full'
				value={styles}
				onValueChange={(value) => setStyles(value as GarmentStyles[])}
			>
				{garmentTypes.map((type) => (
					<ToggleGroupItem
						value={type}
						className='bg-unselected p-2 text-white rounded-3xl flex justify-center items-center text-center'
						key={type}
					>
						{type}
					</ToggleGroupItem>
				))}
			</ToggleGroup>
		</div>
	);
};

export default FilterStyles;
