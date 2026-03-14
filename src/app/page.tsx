import TVOverlay from '@/components/home/tvOverlay';
import AnimatedModel from '@/components/home/animatedModel';
import PhoneAction from '@/components/home/actions/phoneAction';
import PCActions from '@/components/home/actions/pcActions/pcActions';
import TitleBackground from '@/components/home/signs/title/titleBackground';

const secondaryTitle = 'Portfolio piece';
const loggedUser = 'Guest';

const Home: React.FC = () => {
	return (
		<div
			className='bg-background-main p-5 pb-20 flex justify-center items-center w-full h-screen
				overflow-hidden transition-all
				tablet:pb-5'
		>
			<div className='bg-[#CA0034] w-full h-full rounded-5xl relative overflow-hidden'>
				<TitleBackground />
				<AnimatedModel />
				<TitleBackground foreground />
				<span className='absolute top-38 -left-25 -rotate-90 z-40 text-5xl text-white font-secondary drop-shadow-glow select-none'>
					{secondaryTitle}
				</span>
				<span className='absolute bottom-20 right-0 -rotate-90 z-40 text-5xl text-white font-secondary drop-shadow-glow select-none'>
					{loggedUser}
				</span>
				<TVOverlay />
			</div>
			<div>
				<PhoneAction />
				<PCActions />
			</div>
		</div>
	);
};

export default Home;
