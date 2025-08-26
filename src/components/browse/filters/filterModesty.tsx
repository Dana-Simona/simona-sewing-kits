import { Dispatch, SetStateAction } from 'react';

import { Switch } from '@/components/ui/switch';

const modestTitle = 'Modest only';

interface Props {
	isModest: boolean;
	setIsModest: Dispatch<SetStateAction<boolean>>;
}

const FilterModesty: React.FC<Props> = ({ isModest, setIsModest }) => {
	return (
		<div className='flex justify-center items-center gap-5'>
			<span>{modestTitle}</span>
			<Switch
				onCheckedChange={setIsModest}
				checked={isModest}
			/>
		</div>
	);
};

export default FilterModesty;
