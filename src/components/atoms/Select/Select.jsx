import { selectDefaults } from './Select.defaults';
import './Select.css';

export default function Select (props){
    const {options,placeholder,hasError,onChange,customClassName, ...rest} = {
        ...selectDefaults,
        ...props
    };

    const handleChange = (event) => {
        console.log(`[Select] "${rest.name}" changed:`, event.target.value);
        onChange(event);
    };

    return (
        <select
            {...rest}
            onChange={handleChange}
            aria-invalid={hasError}
            className={`atomic-select ${hasError ? 'atomic-select--error' : ''} ${customClassName}`}
        >
            {/* Empty first choice, like "Choisir une catégorie" */}
            {placeholder && <option value="">{placeholder}</option>}

            {options.map((option) => (
                <option key={option.value} value={option.value}>
                    {option.label}
                </option>
            ))}
        </select>
    );
}
