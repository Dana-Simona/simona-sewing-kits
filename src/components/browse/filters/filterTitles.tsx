import { X } from 'lucide-react';
import { Dispatch, SetStateAction } from 'react';

import { Button } from '@/commons/button/button';

interface Props {
	setFilter: Dispatch<SetStateAction<any>>;
	title: string;
}

const FilterTitles: React.FC<Props> = ({ setFilter, title }) => {
	return (
		<div className='flex justify-between items-center my-5 w-full'>
			<div className='flex-1 h-10' />
			<h4 className='w-full text-center flex-1'>{title}</h4>
			<div className='flex-1 flex justify-end'>
				<Button
					variant='secondary'
					onClick={() => setFilter([])}
				>
					<X />
				</Button>
			</div>
		</div>
	);
};

export default FilterTitles;
