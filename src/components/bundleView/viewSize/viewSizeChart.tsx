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
		<div>
			<Dialog>
				<DialogTrigger className='text-selectBlue underline p-2'>
					{sizeChart}
				</DialogTrigger>
				<DialogContent>
					<DialogTitle>{sizeChart}</DialogTitle>
					<SizeChart />
				</DialogContent>
			</Dialog>
		</div>
	);
};

export default ViewSizeChart;
