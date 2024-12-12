import SignUpButtons from './signUp/signUpButtons';
import LandingPageTitle from './title/landingPageTitle';
import ActionPhone from './actions/phone/actionPhone';
import ActionsPC from './actions/pc/actionsPC';
import LandingPageBackground from './landingPageBackground';

const LandingPage: React.FC = () => {
	return (
		<>
			<LandingPageBackground />
			<div className='w-full h-full tablet:w-8/12 flex flex-col justify-between'>
				<div
					className='flex flex-col gap-10 p-10
						tablet:flex-row tablet:gap-0 tablet:items-center'
				>
					<LandingPageTitle />
					<SignUpButtons />
				</div>
				<div className='w-full flex justify-center pb-10 tablet:hidden'>
					<ActionPhone />
				</div>
				<div className='hidden tablet:flex'>
					<ActionsPC />
				</div>
			</div>
		</>
	);
};

export default LandingPage;
