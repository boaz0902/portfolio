document.addEventListener("DOMContentLoaded", () => {
    const contactForm = document.getElementById("contact-form");
    const formMessage = document.getElementById("form-message");
    const fields = ["name", "email", "message"].map((id) => document.getElementById(id));

    if (!contactForm || !formMessage || fields.some((field) => !field)) {
        console.error("Contact form markup is incomplete.");
        return;
    }

    const errors = {
        name: document.getElementById("name-error"),
        email: document.getElementById("email-error"),
        message: document.getElementById("message-error")
    };

    fields.forEach((field) => {
        field.addEventListener("input", () => validateField(field));
        field.addEventListener("blur", () => validateField(field));
    });

    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        const isValid = fields.map(validateField).every(Boolean);
        if (!isValid) {
            contactForm.querySelector('[aria-invalid="true"]')?.focus();
            return;
        }

        if (!window.canSubmitForm || !window.canSubmitForm()) {
            showMessage("Please wait a moment before submitting again.", "error");
            return;
        }

        if (typeof window.emailjs === "undefined") {
            showMessage("Email service is unavailable. Please email me directly at 09plasabas@gmail.com.", "error");
            return;
        }

        const submitButton = contactForm.querySelector('button[type="submit"]');
        submitButton.disabled = true;
        submitButton.textContent = "Sending...";
        formMessage.hidden = true;

        try {
            window.emailjs.init("ri0GSoZBZynorNIzj");
            const response = await window.emailjs.send(
                "service_rmk6ny5",
                "template_h7b06hu",
                {
                    from_name: document.getElementById("name").value.trim(),
                    from_email: document.getElementById("email").value.trim(),
                    message: document.getElementById("message").value.trim(),
                    reply_to: document.getElementById("email").value.trim()
                }
            );

            if (response.status !== 200) throw new Error(`Unexpected email service status: ${response.status}`);
            showMessage("Message sent successfully! I'll get back to you soon.", "success");
            contactForm.reset();
            fields.forEach((field) => {
                field.removeAttribute("aria-invalid");
                errors[field.id].textContent = "";
            });
        } catch (error) {
            console.error("EmailJS request failed:", error);
            showMessage("There was an error sending your message. Please try again or email 09plasabas@gmail.com.", "error");
        } finally {
            submitButton.disabled = false;
            submitButton.textContent = "Send Message";
        }
    });

    function validateField(field) {
        const value = field.value.trim();
        let error = "";

        if (!value) {
            error = "This field is required.";
        } else if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
            error = "Enter a valid email address.";
        } else if (field.id === "name" && value.length < 2) {
            error = "Please enter at least 2 characters.";
        } else if (field.id === "message" && value.length < 10) {
            error = "Please enter at least 10 characters.";
        }

        field.setAttribute("aria-invalid", String(Boolean(error)));
        errors[field.id].textContent = error;
        return !error;
    }

    function showMessage(text, state) {
        formMessage.textContent = text;
        formMessage.dataset.state = state;
        formMessage.hidden = false;
    }
});
