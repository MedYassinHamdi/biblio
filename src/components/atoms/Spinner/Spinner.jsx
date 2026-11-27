import { spinnerDefaults } from './Spinner.defaults';
import './Spinner.css';

export default function Spinner (props){
    const {label,size,customClassName, ...rest} = {
        ...spinnerDefaults,
        ...props
    };

    // role="status": screen readers announce the text when it appears
    return (
        <div {...rest} role="status" className={`atomic-spinner atomic-spinner--${size} ${customClassName}`}>
            <span className="atomic-spinner__circle" aria-hidden="true" />
            <span className="atomic-spinner__label">{label}</span>
        </div>
    );
}
