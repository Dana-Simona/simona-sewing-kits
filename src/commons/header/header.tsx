import Account from './account';
import HeaderActions from './headerActions/headerActions';
import PhoneHeader from './phoneHeader/phoneHeader';

const Header: React.FC = () => {
	return (
		<>
			<HeaderActions />
			<PhoneHeader />
		</>
	);
};

export default Header;
