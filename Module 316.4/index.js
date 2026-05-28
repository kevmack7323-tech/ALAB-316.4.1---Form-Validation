const registrationForm = document.getElementById("registration");
const loginForm = document.getElementById("login");
const errorDisplay = document.getElementById("errorDisplay");

function showError(message, element, event) {
    event.preventDefault();
    errorDisplay.style.display = "block";
    errorDisplay.innerHTML = message;
    if (element) {
        element.focus();
    }
}

function clearError() {
    errorDisplay.style.display = "none";
    errorDisplay.innerHTML = "";
}

registrationForm.addEventListener("submit", function (e) {
    clearError();

    const usernameInput = registrationForm.elements["username"];
    const username = usernameInput.value;

    if (username === "") {
        showError("Username cannot be blank.", usernameInput, e)
        return;
    }
    if (username.length < 4) {
        showError("Username must be at least four character long.", usernameInput, e)
        return;
    }
    const uniqueCharacters = new Set(username);
    if (uniqueCharacters.size < 2) {
        showError("Username must contain at least two unique characters.", usernameInput, e)
        return;
    }
    const usernameRegex = /^[a-zA-Z0-9]+$/;
    if (!usernameRegex.test(username)) {
        showError("Username cannot contain any special characters or whitespace.", usernameInput, e)
        return;
    }
    const emailInput = registrationForm.elements["email"];
    const email = emailInput.value;

    if (email === "") {
        showError("Email cannot be blank.", emailInput, e);
        return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showError("The email must be a valid email address.", emailInput, e);
        return;
    }
    if (email.toLowerCase().endsWith("@example.com")) {
        showError("This email must not me from 'example.com.'", emailInput, e);
        return;
    }
    const passwordInput = registrationForm.elements["password"];
    const passwordCheckInput = registrationForm.elements["passwordCheck"];
    const termsInput = registrationForm.elements["terms"];
    const password = passwordInput.value;
    const passwordCheck = passwordCheckInput.value;
    const lowerUsername = username.toLowerCase();

    if (password.length < 12) {
        showError("Passwords must be at least 12 characters long.", passwordInput, e);
        return;
    }
    if (!/[a-z]/.test(password) || !/[A-Z]/.test(password)) {
        showError("Passwords must have at least one uppercase and one lowercase letter.", passwordInput, e);
        return;
    }
    if (!/\d/.test(password)) {
        showError("Passwords must contain at least one number.", passwordInput, e);
        return;
    }
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
        showError("Passwords must contain at least one special character.", passwordInput, e);
        return;
    }
    if (password.toLowerCase().includes('password')) {
        showError("Passwords cannot contain the word 'password'.", passwordInput, e);
        return;
    }
    if (password.toLowerCase().includes(lowerUsername)) {
        showError("Passwords cannot contain the username.", passwordInput, e);
        return;
    }
    if (password !== passwordCheck) {
        showError("Both passwords must match.", passwordCheckInput, e);
        return;
    }

    if (!termsInput.checked) {
        showError("The terms and conditions must be accepted.", termsInput, e);
        return;
    }

    users[lowerUsername] = {
        username: lowerUsername,
        email: email.toLowerCase(),
        password: password
    };
    localStorage.setItem("users", JSON.stringify(users));

    registrationForm.reset();
    window.alert("Registration successful! You can now log in.")
});

loginForm.addEventListener("submit", function (e) {
    clearError();

    const loginUsernameInput = loginForm.elements["username"];
    const loginPasswordInput = loginForm.elements["password"];

    const loginUsername = loginUsernameInput.value.toLowerCase();
    const loginPassword = loginPasswordInput.value;

    if (loginUsername === "") {
        showError("Username cannot be blank.", loginUsernameInput, e);
        return;
    }
    if (loginPassword === "") {
        showError("Password cannot be blank.", loginPasswordInput, e);
        return;
    }

    if (!users[loginUsername].password !== loginPassword) {
        showError("Incorrect password.", loginPassword, e);
        return
    }

    e.preventDefault();
    loginForm.reset();
    window.alert("Login successful! Congratulations!")



});





















