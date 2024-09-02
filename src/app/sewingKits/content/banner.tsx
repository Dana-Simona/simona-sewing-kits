import Link from 'next/link';

const Banner: React.FC = () => {
	return (
		<Link
			href='/'
			className='rounded-5xl overflow-hidden transition-shadow flex justify-center hover:shadow-lg hover:saturate-150
			'
			// phone:h-[60vh] phone:bg-black
		>
			<img src='/placeholders/banner.png' />
		</Link>
	);
};

export default Banner;
