import Label from '../../atoms/Label/Label.jsx';
import Select from '../../atoms/Select/Select.jsx';
import { selectFieldDefaults } from './SelectField.defaults';
import './SelectField.css';

// Same idea as FormField, but with a Select instead of an Input
export default function SelectField (props){
    // Everything not listed here (name, options, value, onChange...) goes to the Select
    const {id,label,required,hasError,errorMessage,customClassName, ...selectProps} = {
        ...selectFieldDefaults,
        ...props
    };

    const errorId = `${id}-error`;

    return (
        <div className={`select-field ${customClassName}`}>
            <Label htmlFor={id} text={label} required={required} />

            <Select
                {...selectProps}
                id={id}
                hasError={hasError || Boolean(errorMessage)}
                aria-describedby={errorMessage ? errorId : undefined}
            />

            {errorMessage && <p id={errorId} className="select-field__error">{errorMessage}</p>}
        </div>
    );
}
