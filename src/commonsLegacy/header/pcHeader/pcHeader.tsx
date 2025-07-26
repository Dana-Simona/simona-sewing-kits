import Account from '../account';
import HeaderActions from '../headerActions/headerActions';

const PcHeader: React.FC = () => {
	return (
		// TODO: make header sticky
		<header
			className='flex w-full justify-between mt-2 sticky top-0 bg-backgroundMain p-2 z-50'
		>
			<div>Logo</div>
			<HeaderActions />
			<div>
				<Account />
			</div>
		</header>
	);
};

export default PcHeader;
