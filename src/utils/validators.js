export const validateName = (name) => {
    //Validates a string, 2–100 characters, letters only, spaces, and accents
    const regex = /^(?=.*\p{L})[\p{L} ]{2,100}$/u;
    return regex.test(name);
};

export const validateEmail = (email) => {
    // Checks if a string is a valid email address
    const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return regex.test(email);
};

export const validateForm = (
    name,
    email,
    status,
    clientList,
    typeForm = 'newClient',
) => {
    //Validate a form and return errors
    const errors = { name: null, email: null, status: null };
    !validateName(name)
        ? (errors.name = 'Please enter a valid name.')
        : (errors.name = null);

    !validateEmail(email)
        ? (errors.email = 'Please enter a valid email.')
        : (errors.email = null);

    !status ? (errors.status = 'Status is required.') : (errors.status = null);

    if (typeForm === 'newClient') {
        const emailRepeated = Boolean(
            clientList.find((client) => client.email === email),
        );

        if (emailRepeated) errors.email = 'Email already exists.';
    }

    return errors;
};
