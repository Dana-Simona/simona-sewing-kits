import { Dialog, DialogContent, DialogTrigger } from './dialogComponents';
import CustomDialogContent from './customDialogContent/customDialogContent';

interface Props {
	dialogContent: React.ReactElement;
}

const CustomDialog: React.FC<Props> = ({ dialogContent }) => {
	return (
		<Dialog>
			<DialogTrigger>Filter</DialogTrigger>
			<DialogContent className='w-[95vw] min-w-[95vw] flex justify-center items-center flex-col '>
				<CustomDialogContent dialogContent={dialogContent} />
			</DialogContent>
		</Dialog>
	);
};
export default CustomDialog;
