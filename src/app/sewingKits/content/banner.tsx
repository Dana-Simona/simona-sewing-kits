import Link from 'next/link';

const Banner: React.FC = () => {
	return (
		<Link
			href='/'
			className='rounded-5xl overflow-hidden transition-shadow flex justify-center hover:shadow-lg hover:saturate-150 laptop:w-fit w-[90vw] h-[50vh] mb-5'
		>
			<img src='/placeholders/banner.png' className='object-cover' />
		</Link>
	);
};

export default Banner;
