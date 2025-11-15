import { Dispatch, SetStateAction } from 'react';

import { Button } from '@/components/ui/button';
import {
	ShopItemsBundle,
	ShopItemsBundleParser,
} from '@/models/interfaces/dbInterfaces/shopItemBundle';

import ViewSizeChart from './viewSizeChart';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';

interface Props {
	bundle: ShopItemsBundle;
	setSelectedSize: Dispatch<SetStateAction<string>>;
}

const ViewSize: React.FC<Props> = ({ bundle, setSelectedSize }) => {
	const bundleSizes = bundle[ShopItemsBundleParser.FABRIC_LENGTH];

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
				{Object.keys(bundleSizes).map((size) => (
					<ToggleGroupItem
						value={size}
						className='aspect-square size-1/5 text-3xl rounded-3xl'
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
