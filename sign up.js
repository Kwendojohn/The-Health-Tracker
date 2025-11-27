document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("signupForm").addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();
        const confirmPassword = document.getElementById("confirmPassword").value.trim();

        // Email validation pattern
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            alert("Please enter a valid email address.");
            return;
        }

        // Password strength validation (min 8 characters, at least one number & one special character)
        const passwordPattern = /^(?=.*[0-9])(?=.*[!@#$%^&*])[A-Za-z0-9!@#$%^&*]{8,}$/;
        if (!passwordPattern.test(password)) {
            alert("Password must be at least 8 characters long and include at least one number and one special character.");
            return;
        }

        // Confirm password check
        if (password !== confirmPassword) {
            alert("Passwords do not match. Please try again.");
            return;
        }

        alert("Sign-up successful!");
        // Here, add logic to send form data to the backend
    });
});
