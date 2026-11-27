import Label from '../../atoms/Label/Label.jsx';
import Input from '../../atoms/Input/Input.jsx';
import { formFieldDefaults } from './FormField.defaults';
import './FormField.css';

export default function FormField (props){
    // Everything not listed here (type, name, value, onChange...) goes to the Input
    const {id,label,required,hasError,errorMessage,labelAction,customClassName, ...inputProps} = {
        ...formFieldDefaults,
        ...props
    };

    const errorId = `${id}-error`;

    return (
        <div className={`form-field ${customClassName}`}>
            {/* Label on the left, optional action (ex: a link) on the right */}
            <div className="form-field__label-row">
                <Label htmlFor={id} text={label} required={required} />
                {labelAction}
            </div>

            <Input
                {...inputProps}
                id={id}
                hasError={hasError || Boolean(errorMessage)}
                aria-describedby={errorMessage ? errorId : undefined}
            />

            {errorMessage && <p id={errorId} className="form-field__error">{errorMessage}</p>}
        </div>
    );
}
