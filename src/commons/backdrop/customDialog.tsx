import { DialogTitle } from '@radix-ui/react-dialog';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogHeader, DialogTrigger } from './dialogComponents';
import { X } from 'lucide-react';

interface Props {
	dialogContent: React.ReactElement;
}

const CLEAR = 'CLEAR ALL FILTERS';

const CustomDialog: React.FC<Props> = ({ dialogContent }) => {
	return (
		<Dialog>
			<DialogTrigger>Filter</DialogTrigger>
			<DialogContent className='w-11/12'>
				<DialogClose className='absolute bg-backgroundMain rounded-full aspect-square w-10 flex justify-center items-center -top-12 right-0'>
					<X />
				</DialogClose>
				<button className='absolute bg-backgroundMain rounded-full h-10 px-4 flex justify-center items-center -top-12 left-0'>
					{CLEAR}
				</button>
				<DialogHeader>
					<DialogTitle>Filters</DialogTitle>
				</DialogHeader>
				<DialogDescription></DialogDescription> 
				{/* //TODO: make invisible */}
				{dialogContent}
			</DialogContent>
		</Dialog>
	);
};
export default CustomDialog;
