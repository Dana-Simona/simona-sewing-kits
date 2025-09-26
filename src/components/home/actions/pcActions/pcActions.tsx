import Login from '../../signs/login';
import SignUp from '../../signs/signUp';
import PCAction from './pcAction';

const EXPLORE = 'Explore more';
const PATTERNS = 'Free sewing patterns';
const OUTFIT_BUILDER = 'Outfit builder';

const PCActions: React.FC = () => {
	return (
		<div className='hidden laptop:flex flex-col gap-5 p-10 w-[30vw] h-screen'>
			<PCAction
				title={EXPLORE}
				href='/browse'
			/>
			<div className='flex gap-5 w-full h-full row-span-1'>
				<PCAction
					title={PATTERNS}
					href='/sewing-patterns'
				/>
				<PCAction
					title={OUTFIT_BUILDER}
					href='/outfit-builder'
				/>
			</div>
			<div className='h-full flex flex-col gap-5 justify-center items-center'>
				<SignUp /> <Login />
			</div>
		</div>
	);
};

export default PCActions;
