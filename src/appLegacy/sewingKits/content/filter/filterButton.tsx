import { ChevronRight } from 'lucide-react';
import FilterBackdrop from './filterScreen/filterBackdrop';
import { Dispatch, SetStateAction } from 'react';

const ALL_SEWING_KITS = 'Filter by...';

interface Props {
	setIsFiltersOpen: Dispatch<SetStateAction<boolean | undefined>>;
}

const FilterButton: React.FC<Props> = ({ setIsFiltersOpen }) => {
	return (
		<div className='sticky -top-10 z-20 flex items-center justify-center w-full'>
			<button
				className='w-fit px-5 py-3 bg-primaryColor rounded-full 
			flex items-center justify-center z-50 absolute'
				onClick={() => setIsFiltersOpen(true)}
			>
				<span className='text-lg'>{ALL_SEWING_KITS.toUpperCase()}</span>
				<ChevronRight />
			</button>
			<FilterBackdrop />
		</div>
	);
};

export default FilterButton;
