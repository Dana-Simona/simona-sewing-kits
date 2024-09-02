import { ChevronRight } from 'lucide-react';
import FilterBackdrop from './filterBackdrop';

const ALL_SEWING_KITS = 'Filter by...';

const Filter: React.FC = () => {
	return (
		<div className='sticky top-3 z-20 flex items-center justify-center'>
			<button className='w-fit px-5 py-3 bg-primaryPink rounded-full 
			flex items-center justify-center z-50 absolute'>
				<span className='text-lg'>{ALL_SEWING_KITS.toUpperCase()}</span>
				<ChevronRight />
			</button>
			<FilterBackdrop />
		</div>
	);
};

export default Filter;
