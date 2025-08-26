import { Dispatch, SetStateAction } from 'react';

import { BasicColors, ParseColorSwatchToClass } from '@/models/enums/colors';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';

import FilterTitles from './filterTitles';
import { cn } from '@/lib/utils';

const colorsTitle = 'Colors';

interface Props {
	colors: BasicColors[];
	setColors: Dispatch<SetStateAction<BasicColors[]>>;
}

const FilterColors: React.FC<Props> = ({ colors, setColors }) => {
	const garmentTypes = Object.values(BasicColors);

	return (
		<div>
			<FilterTitles
				setFilter={setColors}
				title={colorsTitle}
			/>
			<ToggleGroup
				type='multiple'
				className='flex gap-5 justify-center items-center w-full flex-wrap'
				value={colors}
				onValueChange={(value) => setColors(value as BasicColors[])}
			>
				{garmentTypes.map((type) => (
					<ToggleGroupItem
						value={type}
						className={cn(
							ParseColorSwatchToClass[type],
							'aspect-square bg-[] rounded-full'
						)}
						key={type}
					/>
				))}
			</ToggleGroup>
		</div>
	);
};

export default FilterColors;
