import Link from 'next/link';

const ACTION = 'Go to store';

const PhoneAction: React.FC = () => {
	return (
		<Link
			href='/browse'
			className='flex flex-col bg-gray-200 justify-center items-center p-16 rounded-5xl m-10 laptop:hidden'
		>
			<span>{ACTION}</span>
		</Link>
	);
};

export default PhoneAction;
