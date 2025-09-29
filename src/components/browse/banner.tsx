const bannerTitle = 'Claim your power';
const newCollection = 'New collection';

const Banner: React.FC = () => {
	return (
		<div className='flex flex-col bg-black m-10 rounded-5xl overflow-hidden relative aspect-[3/1] z-40'>
			<img
				src='/placeholders/banner.png'
				className='brightness-75'
			/>
			<div
				className='absolute top-0 left-0 w-full h-full flex flex-col justify-center items-center text-center 
					text-text-color'
			>
				<span className='text-[9vw] font-main drop-shadow-glow'>
					{bannerTitle}
				</span>
				<span className='text-5xl font-secondary'>{newCollection}</span>
			</div>
		</div>
	);
};

export default Banner;
