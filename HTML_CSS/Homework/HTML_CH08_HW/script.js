// Get the form and confirmation message
const form = document.getElementById("musicSurvey");
const message = document.getElementById("message");

// Display a message when the form is submitted
form.addEventListener("submit", function(event) {

    event.preventDefault();

    message.textContent = "Thank you for completing the survey!";

});

// Clear the message when the form is reset
form.addEventListener("reset", function() {

    message.textContent = "";

});