import { buttonDefaults } from './Button.defaults';
import './Button.css';

export default function Button (props){
    const {label,variant,size,type,onClick,customClassName, ...rest} = {
        ...buttonDefaults,
        ...props
    };

    const handleClick = (event) => {
        console.log('[Button] clicked:', label);
        onClick(event);
    };

    return (
        <button
            {...rest}
            type={type}
            onClick={handleClick}
            className={`atomic-button atomic-button--${variant} atomic-button--${size} ${customClassName}`}
        >
            {label}
        </button>
    );
}
