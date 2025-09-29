import Link from 'next/link';

const ACTION = 'Go to store';

const PhoneAction: React.FC = () => {
	return (
		<Link
			href='/browse'
			className='absolute bottom-0 left-0 z-50 flex flex-col bg-gray-200 justify-center items-center overflow-hidden w-7/12 h-2/6 rounded-5xl m-10 backdrop-blur-md bg-transparent border shadow-2xl laptop:hidden'
		>
			<img
				src='/placeholders/outfitPic8.jpg'
				className='opacity-70'
			/>
			<span className='absolute font-secondary text-4xl text-white drop-shadow-glow'>
				{ACTION}
			</span>
		</Link>
	);
};

export default PhoneAction;
