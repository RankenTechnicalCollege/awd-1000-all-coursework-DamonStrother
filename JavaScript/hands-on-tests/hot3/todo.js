// Array containing five starting tasks
let todos = [
    "Complete homework",
    "Study JavaScript",
    "Clean my room",
    "Finish my assignments",
    "Practice coding"
];

// Get the HTML elements
let todoForm = document.querySelector("#todoForm");
let todoInput = document.querySelector("#todoInput");
let todoList = document.querySelector("#todoList");
let message = document.querySelector("#message");

// Display the todo list
function displayTodos() {

    // Clear the current list
    todoList.innerHTML = "";

    // Go through each task
    todos.forEach(function(todo, index) {

        // Create a list item
        let li = document.createElement("li");

        li.className = "list-group-item d-flex justify-content-between align-items-center";

        // Add the task text
        let taskText = document.createElement("span");
        taskText.textContent = todo;

        // Create a remove button
        let removeButton = document.createElement("button");

        removeButton.textContent = "Remove";
        removeButton.className = "btn btn-danger btn-sm";

        // Remove the task when clicked
        removeButton.addEventListener("click", function() {

            todos.splice(index, 1);

            displayTodos();

        });

        // Add the task and button to the list item
        li.appendChild(taskText);
        li.appendChild(removeButton);

        // Add the list item to the page
        todoList.appendChild(li);

    });

}

// Add a new task
todoForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let newTask = todoInput.value.trim();

    // Prevent blank tasks
    if (newTask === "") {

        message.textContent = "Please enter a task.";
        message.className = "mb-2 text-danger";

    }

    else {

        // Add the new task to the array
        todos.push(newTask);

        // Clear the input
        todoInput.value = "";

        // Clear the message
        message.textContent = "";

        // Update the list
        displayTodos();

    }

});

// Display the starting tasks
displayTodos();