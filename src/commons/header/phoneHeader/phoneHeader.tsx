import HomeIcon from '@/assets/icons/phoneActionBar/homeIcon';
import HangerIcon from '@/assets/icons/phoneActionBar/hanger';
import ShoppingCartIcon from '@/assets/icons/phoneActionBar/shoppingCart';
import BlackFullHeartIcon from '@/assets/icons/phoneActionBar/blackFullHeartIcon';

import PhoneHeaderButton from './phoneHeaderButton';
import { HeaderActionType } from '../headerActions/headerActionsType';

const actions: HeaderActionType[] = [
	{
		title: 'home',
		linkSrc: '/sewingKits',
		icon: <HomeIcon />,
	},
	{
		title: 'outfitBuilder',
		linkSrc: '/outfitBuilder',
		icon: <HangerIcon />,
	},
	{
		title: 'favorites',
		linkSrc: '/favorites',
		icon: <BlackFullHeartIcon />,
	},
	{
		title: 'shoppingCart',
		linkSrc: '/shoppingCart',
		icon: <ShoppingCartIcon />,
	},
];

const PhoneHeader: React.FC = () => {
	return (
		<header
			className='fixed bottom-0 z-50 w-full bg-background-main py-3 flex justify-between px-6 rounded-t-3xl items-center shadow-md 
			tablet:justify-evenly
			laptop:hidden
		'
		>
			{actions.map((action) => (
				<PhoneHeaderButton action={action} key={action.linkSrc} />
			))}
		</header>
	);
};

export default PhoneHeader;
