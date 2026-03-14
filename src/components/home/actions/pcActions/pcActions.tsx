import PCAction from './pcAction';
import Login from '../../signs/login';
import SignUp from '../../signs/signUp';
import {
	URL_catalog,
	URL_exploreOutfits,
	URL_outfitBuilder,
} from '@/models/utils/urlPaths';

const EXPLORE = 'Explore more';
const EXPLORE_OUTFITS = 'Find outfits';
const OUTFIT_BUILDER = 'Outfit builder';

const PCActions: React.FC = () => {
	return (
		<div className='hidden laptop:flex flex-col gap-5 p-10 w-[30vw] h-screen'>
			<PCAction
				title={EXPLORE}
				href={URL_catalog}
			/>
			<div className='flex gap-5 w-full h-full row-span-1'>
				<PCAction
					title={EXPLORE_OUTFITS}
					href={URL_exploreOutfits}
				/>
				<PCAction
					title={OUTFIT_BUILDER}
					href={URL_outfitBuilder}
				/>
			</div>
			<div className='h-full flex flex-col gap-5 justify-center items-center'>
				<SignUp /> <Login />
			</div>
		</div>
	);
};

export default PCActions;
