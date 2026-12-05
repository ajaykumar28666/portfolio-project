// 1. Dark / Light Mode Toggle
const themeToggleBtn = document.getElementById("themeToggleBtn");

themeToggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    const isDark = document.body.classList.contains("dark-mode");
    themeToggleBtn.textContent = isDark ? "Light Mode" : "Dark Mode";
});

// 2. Contact Form Email Validation
const contactForm = document.getElementById("contactForm");
const emailInput = document.getElementById("email");
const emailError = document.getElementById("emailError");
const formSuccess = document.getElementById("formSuccess");

function isValidEmail(value) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(value);
}

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const trimmedEmail = emailInput.value.trim();
    formSuccess.textContent = "";

    if (trimmedEmail === "") {
        emailError.textContent = "Email address is required. Please enter your email.";
        emailInput.classList.add("input-error");
        return;
    }

    if (!isValidEmail(trimmedEmail)) {
        emailError.textContent = "Please enter a valid email address (e.g., name@example.com).";
        emailInput.classList.add("input-error");
        return;
    }

    emailError.textContent = "";
    emailInput.classList.remove("input-error");
    formSuccess.textContent = "Form validated successfully!";
    contactForm.reset();
});

// 3. Back to Top Button on Scroll
const backToTopBtn = document.getElementById("backToTopBtn");

window.addEventListener("scroll", () => {
    if (window.scrollY > 250) {
        backToTopBtn.classList.add("show");
    } else {
        backToTopBtn.classList.remove("show");
    }
});

backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});