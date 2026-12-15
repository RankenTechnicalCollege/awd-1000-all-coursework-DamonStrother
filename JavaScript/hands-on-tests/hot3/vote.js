// Starting vote totals
let upvotes = 0;
let downvotes = 0;

// Get the HTML elements
let upvoteButton = document.querySelector("#upvote");
let downvoteButton = document.querySelector("#downvote");

let upvoteDisplay = document.querySelector("#upvotes");
let downvoteDisplay = document.querySelector("#downvotes");
let scoreDisplay = document.querySelector("#score");

// Update the voting results
function updateVotes() {

    // Calculate the total score
    let score = upvotes - downvotes;

    // Display the updated numbers
    upvoteDisplay.textContent = upvotes;
    downvoteDisplay.textContent = downvotes;
    scoreDisplay.textContent = score;

}

// Add an upvote
upvoteButton.addEventListener("click", function() {

    upvotes++;

    updateVotes();

});

// Add a downvote
downvoteButton.addEventListener("click", function() {

    downvotes++;

    updateVotes();

});