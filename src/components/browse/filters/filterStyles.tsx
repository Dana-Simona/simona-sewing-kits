import { Dispatch, SetStateAction } from 'react';

import { GarmentStyles } from '@/models/enums/garmentStyles';

interface Props {
	styles: GarmentStyles[];
	setStyles: Dispatch<SetStateAction<GarmentStyles[]>>;
}

const FilterStyles: React.FC<Props> = ({ setStyles, styles }) => {
	return <div>Filter styles</div>;
};

export default FilterStyles;
