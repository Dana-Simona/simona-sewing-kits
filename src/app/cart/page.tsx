import PcHeader from '@/commons/header/pcHeader/pcHeader';
import PhoneFooter from '@/commons/phoneFooter/phoneFooter';

const Cart: React.FC = () => {
	return (
		<div className='flex flex-col'>
            <PcHeader />
			<PhoneFooter />
		</div>
	);
};

export default Cart;
