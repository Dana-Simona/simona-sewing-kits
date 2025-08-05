import Account from './account';
import HeaderActions from './headerActions/headerActions';
import PcHeader from './pcHeader/pcHeader';
import PhoneHeader from './phoneHeader/phoneHeader';

const Header: React.FC = () => {
	return (
		<>
			<PcHeader />
			<PhoneHeader />
		</>
	);
};

export default Header;
