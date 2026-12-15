// Get the login form
let loginForm = document.querySelector("#loginForm");

// Get the message area
let message = document.querySelector("#message");

// Check the form when submitted
loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get the email and password
    let email = document.querySelector("#email").value;
    let password = document.querySelector("#password").value;

    // Check if either field is blank
    if (email.trim() === "" || password.trim() === "") {

        message.textContent = "You seem to have forgotten your username and password.";
        message.className = "mt-3 text-danger";

    }

    // Check if the login information is correct
    else if (email === "admin@example.com" && password === "password") {

        message.textContent = "Welcome back Admin!";
        message.className = "mt-3 text-success";

    }

    // Display an error for incorrect information
    else {

        message.textContent = "That email and password doesn't seem to be right. Try again.";
        message.className = "mt-3 text-danger";

    }

});