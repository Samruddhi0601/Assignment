
// Select HTML Elements

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");


// Function to Create Task

function createTask(taskName) {

    // Create List Item
    const li = document.createElement("li");

    // Create Checkbox
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    // Create Task Text
    const span = document.createElement("span");
    span.className = "task-text";
    span.textContent = taskName;

    // Create Delete Button
    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.innerHTML = "&#128465;";

    // Add Elements to List Item
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);

    // Add List Item to Task List
    taskList.appendChild(li);

    // Checkbox Event
    checkbox.addEventListener("change", function () {

        li.classList.toggle("completed", checkbox.checked);

        updateCount();

    });

    // Delete Button Event
    deleteBtn.addEventListener("click", function () {

        li.remove();

        updateCount();

    });

}


// Function to Add Task

function addTask() {

    const taskValue = taskInput.value.trim();

    // Prevent Empty Tasks
    if (taskValue === "") {

        alert("Please enter a task!");

        return;

    }

    // Create Task
    createTask(taskValue);

    // Clear Input Field
    taskInput.value = "";

    // Update Count
    updateCount();

}


// Function to Update Count

function updateCount() {

    const allTasks = taskList.querySelectorAll("li");

    const checkedTasks = taskList.querySelectorAll(
        'input[type="checkbox"]:checked'
    );

    totalTasks.textContent = allTasks.length;

    completedTasks.textContent = checkedTasks.length;

}


// Add Button Event
addBtn.addEventListener("click", addTask);


// Enter Key Event
taskInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {

        addTask();

    }

});


// Initial Count
updateCount();
