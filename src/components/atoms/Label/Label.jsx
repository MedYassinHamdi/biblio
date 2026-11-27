import { labelDefaults } from './Label.defaults';
import './Label.css';

export default function Label (props){
    const {text,htmlFor,required,customClassName, ...rest} = {
        ...labelDefaults,
        ...props
    };

    return (
        <label
            {...rest}
            htmlFor={htmlFor}
            className={`atomic-label ${customClassName}`}
        >
            {text}
            {required && <span className="atomic-label__required" aria-hidden="true"> *</span>}
        </label>
    );
}
