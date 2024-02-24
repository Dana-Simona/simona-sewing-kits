export { } from './header.css'

const Header: React.FC = () => {
    return (
        <header className='flex w-full justify-between'>
            <div>
                Logo
            </div>
            <div>
                actions
            </div>
            <div>
                Account
            </div>
        </header>
    )
}

export default Header;