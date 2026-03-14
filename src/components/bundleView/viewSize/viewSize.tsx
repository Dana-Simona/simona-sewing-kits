import { Dispatch, SetStateAction } from 'react';

import {
	Bundle,
	BundleParser,
} from '@/models/interfaces/dbInterfaces/bundle';

import ViewSizeChart from './viewSizeChart';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';

interface Props {
	setSelectedSize: Dispatch<SetStateAction<string>>;
}

const ViewSize: React.FC<Props> = ({ setSelectedSize }) => {
	const bundleSizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL'];

	return (
		<div className='w-full justify-center items-center flex flex-col mb-5'>
			<ViewSizeChart />
			<ToggleGroup
				type='single'
				onValueChange={setSelectedSize}
				variant='secondary'
				className='flex w-full justify-center items-center gap-4 flex-wrap'
				defaultValue='m'
			>
				{bundleSizes.map((size) => (
					<ToggleGroupItem
						value={size}
						className='aspect-square size-1/5 text-3xl rounded-3xl max-h-20 max-w-20'
						key={size}
					>
						{size}
					</ToggleGroupItem>
				))}
			</ToggleGroup>
		</div>
	);
};

export default ViewSize;
