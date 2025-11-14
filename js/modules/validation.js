const removeErrorState = (field, errorElement) => {
    field.classList.remove('input-error');
    errorElement.textContent = '';
};

const setErrorState = (field, errorElement, message) => {
    field.classList.add('input-error');
    errorElement.textContent = message;
};

const validateFullName = (fullnameField, errorElement) => {
    const value = fullnameField.value.trim();
    const words = value.split(/\s+/).filter(Boolean);

    if (words.length < 2) {
        setErrorState(fullnameField, errorElement, 'Informe nome e sobrenome.');
        return false;
    }

    removeErrorState(fullnameField, errorElement);
    return true;
};

const validateEmail = (emailField, errorElement) => {
    const value = emailField.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(value)) {
        setErrorState(emailField, errorElement, 'Informe um email válido.');
        return false;
    }

    removeErrorState(emailField, errorElement);
    return true;
};

const validateMessage = (messageField, errorElement) => {
    const value = messageField.value.trim();

    if (value.length === 0) {
        setErrorState(messageField, errorElement, 'Escreva uma mensagem.');
        return false;
    }

    removeErrorState(messageField, errorElement);
    return true;
};

export const validateContactForm = (form) => {
    const fullnameField = form.querySelector('#fullname');
    const emailField = form.querySelector('#email');
    const messageField = form.querySelector('#message');

    const fullnameError = form.querySelector('#fullname-error');
    const emailError = form.querySelector('#email-error');
    const messageError = form.querySelector('#message-error');

    const isFullnameValid = validateFullName(fullnameField, fullnameError);
    const isEmailValid = validateEmail(emailField, emailError);
    const isMessageValid = validateMessage(messageField, messageError);

    return isFullnameValid && isEmailValid && isMessageValid;
};

export const handleFormSubmit = (event) => {
    event.preventDefault();

    const form = event.target;
    const isValid = validateContactForm(form);

    if (isValid) {
        alert('Formulário enviado com sucesso!');
        form.reset();

        const errorMessages = form.querySelectorAll('.error-message');
        errorMessages.forEach((element) => {
            element.textContent = '';
        });

        const inputFields = form.querySelectorAll('.input-error');
        inputFields.forEach((field) => field.classList.remove('input-error'));
    }
};
