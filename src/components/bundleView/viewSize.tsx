import { Dispatch, SetStateAction } from 'react';

import {
	ShopItemsBundle,
	ShopItemsBundleParser,
} from '@/models/interfaces/shopItemBundle';

import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '../ui/select';
import { upperCase } from 'lodash';

interface Props {
	bundle: ShopItemsBundle;
	selectedSize: string;
	setSelectedSize: Dispatch<SetStateAction<string>>;
}

const ViewSize: React.FC<Props> = ({
	bundle,
	selectedSize,
	setSelectedSize,
}) => {
	const bundleSizes = bundle[ShopItemsBundleParser.FABRIC_LENGTH];

	return (
		<div>
			<Select onValueChange={setSelectedSize}>
				<SelectTrigger>
					<SelectValue placeholder={selectedSize} />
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
