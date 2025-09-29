import { Dispatch, SetStateAction } from 'react';

import { Button } from '@/commons/button/button';
import { BasicColors } from '@/models/enums/colors';
import { GarmentTypes } from '@/models/enums/garmentTypes';
import { GarmentStyles } from '@/models/enums/garmentStyles';

import FilterTypes from './filterTypes';
import FilterStyles from './filterStyles';
import FilterColors from './filterColors';
import FilterModesty from './filterModesty';
import {
	Dialog,
	DialogContent,
	DialogTitle,
	DialogTrigger,
} from '../../ui/dialog';

const FILTER_BY = 'Filter by';
const clearFilters = 'Clear all filters';

interface Props {
	isModest: boolean;
	setIsModest: Dispatch<SetStateAction<boolean>>;
	types: GarmentTypes[];
	setTypes: Dispatch<SetStateAction<GarmentTypes[]>>;
	styles: GarmentStyles[];
	setStyles: Dispatch<SetStateAction<GarmentStyles[]>>;
	colors: BasicColors[];
	setColors: Dispatch<SetStateAction<BasicColors[]>>;
}

const Filters: React.FC<Props> = ({
	isModest,
	setIsModest,
	types,
	setTypes,
	styles,
	setStyles,
	colors,
	setColors,
}) => {
	const handleClearFilters = () => {
		setTypes([]);
		setStyles([]);
		setColors([]);
		setIsModest(false);
	};

	return (
		<Dialog>
			<DialogTrigger className='sticky top-10 z-50'>
				<span className='bg-primary-color rounded-full p-5 px-10'>
					{FILTER_BY}
				</span>
			</DialogTrigger>
			<DialogContent aria-describedby={undefined}>
				<DialogTitle className='flex justify-between items-center'>
					<span>{FILTER_BY}</span>
					<Button
						onClick={handleClearFilters}
						variant='secondary'
					>
						{clearFilters}
					</Button>
				</DialogTitle>
				<FilterModesty
					isModest={isModest}
					setIsModest={setIsModest}
				/>
				<FilterTypes
					types={types}
					setTypes={setTypes}
				/>
				<FilterStyles
					styles={styles}
					setStyles={setStyles}
				/>
				<FilterColors
					colors={colors}
					setColors={setColors}
				/>
			</DialogContent>
		</Dialog>
	);
};

export default Filters;
