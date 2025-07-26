const CLEAR = 'CLEAR ALL FILTERS';

const ClearAllDialogButton: React.FC = () => {
	return (
		<button className='bg-backgroundMain rounded-full h-10 px-4 flex justify-center items-center'>
			{CLEAR}
		</button>
	);
};
export default ClearAllDialogButton;
