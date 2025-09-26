import PhoneAction from '@/components/home/actions/phoneAction';
import PCActions from '@/components/home/actions/pcActions/pcActions';
import TitleBackground from '@/components/home/signs/title/titleBackground';

const Home: React.FC = () => {
	return (
		<div
			className='bg-backgroundMain p-5 pb-20 flex justify-center items-center w-full h-screen
				overflow-hidden transition-all
				tablet:pb-5'
		>
			<div className='bg-[#CA0034] w-full h-full rounded-5xl relative overflow-hidden'>
				<TitleBackground />
				<div className='absolute top-0 z-20 h-screen w-full flex justify-center'>
					<img
						src='/landingPage/model1.png'
						className='h-full object-cover drop-shadow-[-5px_-5px_0px_rgba(255,255,255,1)]'
					/>
				</div>
				<TitleBackground foreground />
			</div>
			<div>
				<PCActions />
				<PhoneAction />
			</div>
		</div>
	);
};

export default Home;
