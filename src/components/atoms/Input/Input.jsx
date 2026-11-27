import { inputDefaults } from './Input.defaults';
import './Input.css';

export default function Input (props){
    const {type,hasError,onChange,customClassName, ...rest} = {
        ...inputDefaults,
        ...props
    };

    const handleChange = (event) => {
        // Never print a real password in the console
        const shownValue = type === 'password' ? '******' : event.target.value;
        console.log(`[Input] "${rest.name}" changed:`, shownValue);
        onChange(event);
    };

    return (
        <input
            {...rest}
            type={type}
            onChange={handleChange}
            aria-invalid={hasError}
            className={`atomic-input ${hasError ? 'atomic-input--error' : ''} ${customClassName}`}
        />
    );
}
