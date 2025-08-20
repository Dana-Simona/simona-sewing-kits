import CartItems from '@/components/cart/cartItems';
import PcHeader from '@/commons/header/pcHeader/pcHeader';
import PhoneFooter from '@/commons/phoneFooter/phoneFooter';

const Cart: React.FC = () => {
	return (
		<div className='flex flex-col'>
			<PcHeader />
			<CartItems />
			<PhoneFooter />
		</div>
	);
};

export default Cart;
