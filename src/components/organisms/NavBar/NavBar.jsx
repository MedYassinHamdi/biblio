import Logo from '../../atoms/Logo/Logo.jsx';
import Button from '../../atoms/Button/Button.jsx';
import NavLinks from '../../molecules/NavLinks/NavLinks.jsx';
import UserMenu from '../../molecules/UserMenu/UserMenu.jsx';
import { navBarDefaults } from './NavBar.defaults';
import './NavBar.css';

export default function NavBar (props){
    const {logoText,links,activeLink,user,onNavigate,onLogin,onLogout,customClassName} = {
        ...navBarDefaults,
        ...props
    };

    console.log('[NavBar] render, user:', user ? user.name : 'not logged in');

    // Logo click: same idea as NavLinks (no reload when onNavigate is given)
    const handleLogoClick = (event) => {
        console.log('[NavBar] logo clicked');
        if (onNavigate) {
            event.preventDefault();
            onNavigate('/');
        }
    };

    const handleLogin = () => {
        console.log('[NavBar] login clicked');
        onLogin();
    };

    return (
        <header className={`navbar ${customClassName}`}>
            <Logo text={logoText} href="/" onClick={handleLogoClick} />

            <NavLinks links={links} activeLink={activeLink} onNavigate={onNavigate} />

            {/* Logged in: avatar + name + logout. Otherwise: login button */}
            {user ? (
                <UserMenu user={user} onLogout={onLogout} />
            ) : (
                <Button label="Connexion" onClick={handleLogin} />
            )}
        </header>
    );
}
