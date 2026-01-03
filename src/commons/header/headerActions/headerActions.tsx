import {
	URL_exploreOutfits,
	URL_favorite_kits,
	URL_home,
} from '@/models/utils/urlPaths';

import HeaderAction from './header action/headerAction';
import { HeaderActionType } from './headerActionsType';

const actions: HeaderActionType[] = [
	{
		title: 'Sewing kits',
		linkSrc: URL_home,
	},
	{
		title: 'Outfits',
		linkSrc: URL_exploreOutfits,
	},
	{
		title: 'favorites',
		linkSrc: URL_favorite_kits,
	},
];

const HeaderActions: React.FC = () => {
	return (
		<div className='gap-10 laptop:flex justify-center font-main text-xl'>
			{actions.map((action) => (
				<HeaderAction
					key={action.title}
					actionButton={action}
				/>
			))}
		</div>
	);
};

export default HeaderActions;
