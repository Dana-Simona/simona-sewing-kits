import Link from 'next/link';

const Banner: React.FC = () => {
	return (
		<Link
			href='/'
			className='rounded-5xl overflow-hidden transition-shadow hover:shadow-lg hover:saturate-150'
		>
			<img src='/placeholders/banner.png' />
		</Link>
	);
};

export default Banner;
