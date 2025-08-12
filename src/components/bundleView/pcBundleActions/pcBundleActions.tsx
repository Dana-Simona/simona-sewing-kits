import { Button } from '@/commons/button/button';

const addToCart = 'Add to cart';

interface Props {
	calculatedPrice: number;
}

const PcBundleActions: React.FC<Props> = ({ calculatedPrice }) => {
	return (
		<div className='hidden laptop:flex justify-between px-4 items-center'>
			<Button>{addToCart}</Button>
			<p>{calculatedPrice}$</p>
		</div>
	);
};

export default PcBundleActions;
