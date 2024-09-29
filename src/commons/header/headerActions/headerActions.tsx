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
        <div className='hidden gap-10 laptop:flex justify-center p-3'>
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