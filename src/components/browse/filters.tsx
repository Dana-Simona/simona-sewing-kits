import { Button } from '@/commons/button/button';

const FILTER_BY = 'Filter by';
const Filters: React.FC = () => {
	return (
		<Button className='flex flex-col mx-10'>
			<span>{FILTER_BY}</span>
		</Button>
	);
};

export default Filters;
