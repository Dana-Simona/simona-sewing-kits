'use client';
import { useState } from 'react';

import { BasicColors } from '@/models/enums/colors';
import { GarmentTypes } from '@/models/enums/garmentTypes';
import { GarmentStyles } from '@/models/enums/garmentStyles';

import FilterTypes from './filterTypes';
import FilterStyles from './filterStyles';
import FilterColors from './filterColors';
import FilterModesty from './filterModesty';
import { Dialog, DialogContent, DialogTrigger } from '../../ui/dialog';

const FILTER_BY = 'Filter by';
const Filters: React.FC = () => {
	const [types, setTypes] = useState<GarmentTypes[]>([]);
	const [styles, setStyles] = useState<GarmentStyles[]>([]);
	const [colors, setColors] = useState<BasicColors[]>([]);
	const [isModest, setIsModest] = useState<boolean>(false);

	return (
		<Dialog>
			<DialogTrigger>
				<span className='bg-primaryColor rounded-full p-5 px-10'>
					{FILTER_BY}
				</span>
			</DialogTrigger>
			<DialogContent>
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
				<FilterModesty
					isModest={isModest}
					setIsModest={setIsModest}
				/>
			</DialogContent>
		</Dialog>
	);
};

export default Filters;
