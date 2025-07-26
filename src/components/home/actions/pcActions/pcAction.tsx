import { Button } from '@/commons/button/button';
import Link from 'next/link';

interface Props {
	title: string;
	href: string;
}
const PCAction: React.FC<Props> = ({ title, href }) => {
	return (
		<Link href={href} className='flex flex-col'>
			<div className='w-64 h-40 bg-gray-500 rounded-4xl'></div>
			<Button>{title}</Button>
		</Link>
	);
};

export default PCAction;
