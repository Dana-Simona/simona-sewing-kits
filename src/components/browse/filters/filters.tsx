'use client';
import { useState } from 'react';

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
import { Button } from '@/commons/button/button';

const FILTER_BY = 'Filter by';
const clearFilters = 'Clear all filters';

const Filters: React.FC = () => {
	const [types, setTypes] = useState<GarmentTypes[]>([]);
	const [styles, setStyles] = useState<GarmentStyles[]>([]);
	const [colors, setColors] = useState<BasicColors[]>([]);
	const [isModest, setIsModest] = useState<boolean>(false);

	const handleClearFilters = () => {
		setTypes([]);
		setStyles([]);
		setColors([]);
		setIsModest(false);
	};

	return (
		<Dialog>
			<DialogTrigger>
				<span className='bg-primaryColor rounded-full p-5 px-10'>
					{FILTER_BY}
				</span>
			</DialogTrigger>
			<DialogContent aria-describedby={undefined}>
				<DialogTitle className='flex justify-between items-center'>
					<h3>{FILTER_BY}</h3>
					<Button onClick={handleClearFilters}>{clearFilters}</Button>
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
