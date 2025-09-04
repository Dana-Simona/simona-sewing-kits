import { Dispatch, SetStateAction } from 'react';

import {
	ShopItemsBundle,
	ShopItemsBundleParser,
} from '@/models/interfaces/dbInterfaces/shopItemBundle';

import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '../../ui/select';
import { upperCase } from 'lodash';
import ViewSizeChart from './viewSizeChart';

interface Props {
	bundle: ShopItemsBundle;
	setSelectedSize: Dispatch<SetStateAction<string>>;
}

const ViewSize: React.FC<Props> = ({ bundle, setSelectedSize }) => {
	const bundleSizes = bundle[ShopItemsBundleParser.FABRIC_LENGTH];

	return (
		<div className='w-full'>
			<ViewSizeChart />
			<Select onValueChange={setSelectedSize}>
				<SelectTrigger>
					<SelectValue placeholder='M' />
				</SelectTrigger>
				<SelectContent>
					{Object.keys(bundleSizes).map((size) => (
						<SelectItem
							value={size}
							key={size}
						>
							{upperCase(size)}
						</SelectItem>
					))}
				</SelectContent>
			</Select>
		</div>
	);
};

export default ViewSize;
