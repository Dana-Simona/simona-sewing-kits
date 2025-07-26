'use client';
import { useState } from 'react';
import FilterButton from './filterButton';
import FilterScreen from './filterScreen/filterScreen';

const Filter: React.FC = () => {
	const [isFiltersOpen, setIsFiltersOpen] = useState<boolean>();
	return (
		<>
			{/* <FilterButton setIsFiltersOpen={setIsFiltersOpen} />
			{isFiltersOpen && <FilterScreen />} */}
		</>
	);
};

export default Filter;
