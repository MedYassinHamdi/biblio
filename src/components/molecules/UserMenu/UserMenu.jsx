import Avatar from '../../atoms/Avatar/Avatar.jsx';
import Button from '../../atoms/Button/Button.jsx';
import { userMenuDefaults } from './UserMenu.defaults';
import './UserMenu.css';

export default function UserMenu (props){
    const {user,logoutLabel,onLogout,customClassName} = {
        ...userMenuDefaults,
        ...props
    };

    const handleLogout = () => {
        console.log('[UserMenu] logout clicked by:', user.name);
        onLogout();
    };

    return (
        <div className={`user-menu ${customClassName}`}>
            <Avatar name={user.name} imageUrl={user.imageUrl} size="small" />
            <span className="user-menu__name">{user.name}</span>
            <Button label={logoutLabel} variant="secondary" onClick={handleLogout} />
        </div>
    );
}
