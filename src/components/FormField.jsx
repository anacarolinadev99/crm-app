import React from 'react';

function FormField({
    id,
    type,
    label,
    value,
    required,
    onChange,
    errorMessage,
}) {
    return (
        <div className="field-form-client">
            <label htmlFor={id}>{label}</label>
            <input
                type={type}
                id={id}
                value={value}
                required={required}
                onChange={onChange}
            />
            {errorMessage && <p className="error-message">{errorMessage}</p>}
        </div>
    );
}

export default FormField;
