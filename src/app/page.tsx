import Title from '@/components/home/title';
import Login from '@/components/home/signs/login';
import SignUp from '@/components/home/signs/signUp';
import PhoneAction from '@/components/home/actions/phoneAction';
import PCActions from '@/components/home/actions/pcActions/pcActions';
import AnimatedBackground from '@/components/home/animatedBackground';

const Home: React.FC = () => {
	return (
		<>
			{/* <AnimatedBackground /> */}
			<div className='flex flex-col justify-between h-screen'>
				<div className='flex flex-col gap-16'>
					<Title />
					<div className='flex flex-col gap-5 px-10'>
						<SignUp /> <Login />
					</div>
				</div>
				<div>
					<PCActions />
					<PhoneAction />
				</div>
			</div>
		</>
	);
};

export default Home;
