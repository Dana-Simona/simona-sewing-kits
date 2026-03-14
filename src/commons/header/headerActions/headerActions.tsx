import {
	URL_exploreOutfits,
	URL_favorites,
	URL_catalog,
} from '@/models/utils/urlPaths';

import HeaderAction from './header action/headerAction';
import { HeaderActionType } from './headerActionsType';

const actions: HeaderActionType[] = [
	{
		title: 'Explore',
		linkSrc: URL_catalog,
	},
	{
		title: 'Outfits',
		linkSrc: URL_exploreOutfits,
	},
	{
		title: 'favorites',
		linkSrc: URL_favorites,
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
