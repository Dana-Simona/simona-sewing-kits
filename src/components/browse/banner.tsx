const bannerTitle = 'Claim your power.';
const phoneTitleBreak = ['Claim', 'your power.'];
const newCollection = 'New collection';

const Banner: React.FC = () => {
	return (
		<div className='flex flex-col bg-black m-10 rounded-5xl overflow-hidden relative aspect-[6/7] laptop:aspect-[3/1] tablet:aspect-[2/1] z-40 mx-50'>
			<img
				src='/placeholders/banner.png'
				className='brightness-75 w-full h-full object-cover object-right'
			/>
			<div
				className='absolute top-0 left-0 w-full h-full flex flex-col justify-center items-center 
					text-center text-text-color gap-10'
			>
				<div className='flex flex-col text-[12vw] leading-15 font-main drop-shadow-glow tablet:hidden'>
					{phoneTitleBreak.map((title) => (
						<span key={title}>{title}</span>
					))}
				</div>
				<span className='hidden tablet:flex leading-11 tablet:text-[9vw] font-main drop-shadow-glow pc:leading-28'>
					{bannerTitle}
				</span>
				<span className='tablet:text-5xl font-secondary text-2xl'>
					{newCollection}
				</span>
			</div>
		</div>
	);
};

export default Banner;
