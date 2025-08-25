import { Dispatch, SetStateAction } from 'react';

interface Props {
	isModest: boolean;
	setIsModest: Dispatch<SetStateAction<boolean>>;
}

const FilterModesty: React.FC<Props> = ({ isModest, setIsModest }) => {
	return <div>Filter modesty</div>;
};

export default FilterModesty;
