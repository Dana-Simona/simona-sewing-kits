import { DialogDescription, DialogTitle } from '@radix-ui/react-dialog';

import { DialogHeader } from '../dialogComponents';
import ClearAllDialogButton from './additionalButtons/clearAllFiltersButton';
import CloseDialogButton from './additionalButtons/closeDialogButton';

interface Props {
	dialogContent: React.ReactElement;
}

const CustomDialogContent: React.FC<Props> = ({ dialogContent }) => {
	return (
		<div className='flex flex-col gap-1'>
			<div className='flex justify-between'>
				<ClearAllDialogButton />
				<CloseDialogButton />
			</div>

			<>
				{/* //TODO: make invisible */}
				<DialogHeader>
					<DialogTitle></DialogTitle>
				</DialogHeader>
				<DialogDescription></DialogDescription>
				{/* //TODO: make invisible */}
			</>

			<div className='bg-backgroundMain rounded-5xl shadow-lg p-10 w-[90vw]'>
				{dialogContent}
			</div>
		</div>
	);
};
export default CustomDialogContent;
