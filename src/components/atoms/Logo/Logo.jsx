import { logoDefaults } from './Logo.defaults';
import './Logo.css';

export default function Logo (props){
    const {text,href,onClick,customClassName, ...rest} = {
        ...logoDefaults,
        ...props
    };

    const handleClick = (event) => {
        console.log('[Logo] clicked, going to:', href);
        onClick(event);
    };

    return (
        <a
            {...rest}
            href={href}
            onClick={handleClick}
            className={`atomic-logo ${customClassName}`}
        >
            {text}
        </a>
    );
}
