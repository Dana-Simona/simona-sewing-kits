import HeaderActions from './headerActions/headerActions';

const Header: React.FC = () => {
    return (
        <header className='flex w-full justify-between mt-2'>
            <div>
                Logo
            </div>
            <HeaderActions />
            <div>
                Account
            </div>
        </header>
    )
}

export default Header;