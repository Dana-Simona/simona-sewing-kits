import { ChevronRight } from 'lucide-react';

const ALL_SEWING_KITS = 'All Sewing Kits';

const Filter: React.FC = () => {
	return (
		<button className='w-fit px-5 py-3 bg-primaryPink rounded-full flex items-center justify-center'>
			<span className='text-lg'>{ALL_SEWING_KITS.toUpperCase()}</span>
			<ChevronRight />
		</button>
	);
};

export default Filter;
