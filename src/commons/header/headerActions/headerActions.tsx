import HeaderAction from './header action/headerAction';
import { HeaderActionType } from './headerActionsType';

const actions: HeaderActionType[] = [
    {
        title: 'home',
        linkSrc: '/'
    },
    {
        title: 'outfitBuilder',
        linkSrc: '/outfitBuilder'
    },
    {
        title: 'sewingKits',
        linkSrc: '/sewingKits'
    },
]

const HeaderActions: React.FC = () => {

    return (
        <div className='flex gap-10'>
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