import { badgeDefaults } from './Badge.defaults';
import './Badge.css';

export default function Badge (props){
    const {label,tone,customClassName, ...rest} = {
        ...badgeDefaults,
        ...props
    };

    return (
        <span {...rest} className={`atomic-badge atomic-badge--${tone} ${customClassName}`}>
            {label}
        </span>
    );
}
