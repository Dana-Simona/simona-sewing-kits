import { Trash } from 'lucide-react';

import { Tools, ToolsParser } from '@/models/interfaces/dbInterfaces/tools';
import { LocalStorageCart } from '@/models/interfaces/localStorageCart';

import { Button } from '../../components/ui/button';

interface Props {
	tool: Tools;
}

const CheckoutTool: React.FC<Props> = ({ tool }) => {
	const handleRemoveItem = () => {
		const localStorageCart = localStorage.getItem('Cart');
		const parsedCart: LocalStorageCart[] =
			localStorageCart && JSON.parse(localStorageCart);
		const removeItem = parsedCart.filter(
			(cartItem) => cartItem.itemId !== tool[ToolsParser.ID]
		);
		localStorage.setItem('Cart', JSON.stringify(removeItem));
		window.dispatchEvent(new Event('localStorageChange'));
	};

	return (
		<div className='flex gap-5 p-10 bg-gray-300'>
			<img
				src={tool[ToolsParser.SRC]}
				className='rounded-3xl w-5/12'
			/>
			<span>{tool[ToolsParser.TITLE]}</span>
			<span>${tool[ToolsParser.MARKUP_PRICE]}</span>
			<div>
				<Button onClick={handleRemoveItem}>
					<Trash />
				</Button>
			</div>
		</div>
	);
};

export default CheckoutTool;
