import {
	Dialog,
	DialogContent,
	DialogTitle,
	DialogTrigger,
} from '@/components/ui/dialog';
import SizeChart from './sizeChart';

const sizeChart = 'size chart';

const ViewSizeChart: React.FC = () => {
	return (
		<div className='w-full'>
			<Dialog>
				<DialogTrigger className='text-blue-400 underline p-2 bg-transparent font- '>
					{sizeChart}
				</DialogTrigger>
				<DialogContent aria-describedby={undefined}>
					<DialogTitle>{sizeChart}</DialogTitle>
					<SizeChart />
				</DialogContent>
			</Dialog>
		</div>
	);
};

export default ViewSizeChart;
