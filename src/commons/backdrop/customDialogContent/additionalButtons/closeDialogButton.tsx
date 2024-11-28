import { X } from 'lucide-react';
import { DialogClose } from '@radix-ui/react-dialog';

const CloseDialogButton: React.FC = () => {
	return (
		<DialogClose className='bg-backgroundMain rounded-full aspect-square w-10 flex justify-center items-center'>
			<X />
		</DialogClose>
	);
};
export default CloseDialogButton;
