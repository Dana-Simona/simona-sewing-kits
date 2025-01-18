import HeaderAction from './header action/headerAction';
import { HeaderActionType } from './headerActionsType';

const actions: HeaderActionType[] = [
    {
        title: 'home',
        linkSrc: '/'
    },
    {
        title: 'Outfit Builder',
        linkSrc: '/outfitBuilder'
    },
    {
        title: 'Sewing Kits',
        linkSrc: '/sewingKits'
    },
]

const HeaderActions: React.FC = () => {
    return (
        <div className='hidden gap-10 laptop:flex justify-center font-main'>
            {
                actions.map(action => (
                    <HeaderAction
                        key={action.title}
                        actionButton={action}
                    />
                ))
            }
        </div>
    )
}

export default HeaderActions;