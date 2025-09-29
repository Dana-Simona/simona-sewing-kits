import Link from 'next/link';

interface Props {
	title: string;
	href: string;
}
const PCAction: React.FC<Props> = ({ title, href }) => {
	return (
		<Link
			href={href}
			className='flex flex-col h-full w-full gap-3'
		>
			<div className='w-full h-full bg-gray-500 rounded-4xl flex justify-center items-center text-center'>
				{title}
			</div>
		</Link>
	);
};

export default PCAction;
