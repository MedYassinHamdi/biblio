import { useId, useState } from 'react';
import Button from '../../atoms/Button/Button.jsx';
import FormField from '../../molecules/FormField/FormField.jsx';
import SelectField from '../../molecules/SelectField/SelectField.jsx';
import { dynamicFormDefaults } from './DynamicForm.defaults';
import './DynamicForm.css';

// { title: '', author: '' ... } built from the fields list
function getStartValues(fields, initialValues) {
    const values = {};
    fields.forEach((field) => {
        values[field.name] = initialValues[field.name] ?? '';
    });
    return values;
}

// Returns { fieldName: 'error message' } for every invalid field
function validate(fields, values) {
    const errors = {};
    fields.forEach((field) => {
        const value = String(values[field.name]).trim();

        if (field.required && value === '') {
            errors[field.name] = `${field.label} est obligatoire.`;
        } else if (field.min !== undefined && value !== '' && Number(value) < field.min) {
            errors[field.name] = `${field.label} doit être au moins ${field.min}.`;
        }
    });
    return errors;
}

// Inputs always give text: turn "3" into 3 for number fields (empty stays empty)
function convertNumbers(fields, values) {
    const result = { ...values };
    fields.forEach((field) => {
        if (field.type === 'number' && values[field.name] !== '') {
            result[field.name] = Number(values[field.name]);
        }
    });
    return result;
}

export default function DynamicForm (props){
    const {fields,initialValues,submitLabel,cancelLabel,resetOnSubmit,onSubmit,onCancel,customClassName} = {
        ...dynamicFormDefaults,
        ...props
    };

    // One state object for all the fields
    const [values, setValues] = useState(() => getStartValues(fields, initialValues));
    const [errors, setErrors] = useState({});

    // Unique prefix so ids never clash when two forms are on the same page
    const formId = useId();

    // One function for every field: "name" tells which field changed
    const handleChange = (event) => {
        const { name, value } = event.target;
        setValues((previous) => ({ ...previous, [name]: value }));
    };

    const handleSubmit = (event) => {
        event.preventDefault(); // stop the page from reloading
        const newErrors = validate(fields, values);
        setErrors(newErrors);

        if (Object.keys(newErrors).length > 0) {
            console.log('[DynamicForm] invalid fields:', newErrors);
            return;
        }

        console.log('[DynamicForm] valid, sending:', values);
        onSubmit(convertNumbers(fields, values));

        if (resetOnSubmit) {
            setValues(getStartValues(fields, initialValues));
        }
    };

    return (
        <form onSubmit={handleSubmit} noValidate className={`dynamic-form ${customClassName}`}>
            <div className="dynamic-form__grid">
                {fields.map((field) => {
                    // Same props for both kinds of field
                    const commonProps = {
                        id: `${formId}-${field.name}`,
                        name: field.name,
                        label: field.label,
                        required: field.required,
                        value: values[field.name],
                        errorMessage: errors[field.name],
                        onChange: handleChange,
                        customClassName: field.width === 'full' ? 'dynamic-form__field--full' : '',
                    };

                    // type "select" -> a dropdown, everything else -> a text input
                    if (field.type === 'select') {
                        return (
                            <SelectField
                                key={field.name}
                                {...commonProps}
                                options={field.options}
                                placeholder={field.placeholder}
                            />
                        );
                    }

                    return (
                        <FormField
                            key={field.name}
                            {...commonProps}
                            type={field.type ?? 'text'}
                            placeholder={field.placeholder}
                            min={field.min}
                        />
                    );
                })}
            </div>

            <div className="dynamic-form__actions">
                {onCancel && <Button label={cancelLabel} variant="ghost" onClick={onCancel} />}
                <Button type="submit" label={submitLabel} />
            </div>
        </form>
    );
}
