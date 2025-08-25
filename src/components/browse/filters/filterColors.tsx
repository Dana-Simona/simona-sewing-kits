import { Dispatch, SetStateAction } from 'react';

import { BasicColors } from '@/models/enums/colors';

interface Props {
	colors: BasicColors[];
	setColors: Dispatch<SetStateAction<BasicColors[]>>;
}

const FilterColors: React.FC<Props> = ({ colors, setColors }) => {
	return <div>Filter colors</div>;
};

export default FilterColors;
