
export function validateContactForm(formData) {
    const errors = {};

    if (!formData.name.trim()) {
        errors.name = "Name is required";
    } else if (formData.name.trim().length < 3) {
        errors.name = "Name must contain at least 3 characters";
    } else if (!/^[a-zA-Z\s]+$/.test(formData.name.trim())) {
        errors.name = "Name should contain only letters";
    }

    if (!formData.email.trim()) {
        errors.email = "Email is required";
    } else if (
        !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(formData.email.trim())
    ) {
        errors.email = "Please enter a valid email address";
    }

    if (!formData.message.trim()) {
        errors.message = "Message is required";
    } else if (formData.message.trim().length < 10) {
        errors.message = "Message must contain at least 10 characters";
    }

    return errors;
}
