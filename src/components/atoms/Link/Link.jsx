import { linkDefaults } from './Link.defaults';
import './Link.css';

export default function Link (props){
    const {label,href,isActive,onClick,customClassName, ...rest} = {
        ...linkDefaults,
        ...props
    };

    const handleClick = (event) => {
        console.log('[Link] clicked:', label, '->', href);
        onClick(event);
    };

    return (
        <a
            {...rest}
            href={href}
            onClick={handleClick}
            aria-current={isActive ? 'page' : undefined}
            className={`atomic-link ${isActive ? 'atomic-link--active' : ''} ${customClassName}`}
        >
            {label}
        </a>
    );
}
