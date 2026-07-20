// Array to track and manage tasks in memory
let tasks = [];

// DOM Elements Selection
const todoForm = document.getElementById('todo-form');
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');

// Function to render tasks from the array into the UI
function renderTasks() {
    // Clear out current display list to prevent duplicates
    taskList.innerHTML = '';

    // Loop through the array structures using dynamic DOM elements generation
    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'completed' : ''}`;

        // Create inner content layout
        li.innerHTML = `
            <span class="task-text" onclick="toggleTask(${index})">${task.text}</span>
            <button class="delete-btn" onclick="deleteTask(${index})">Delete</button>
        `;

        taskList.appendChild(li);
    });
}

// Function to handle adding a new task to the array
todoForm.addEventListener('submit', function(event) {
    event.preventDefault(); // Stop the form from executing page refreshes
    
    const taskText = taskInput.value.trim();
    if (taskText === '') return;

    // Push new item object structure into our tracker array
    tasks.push({
        text: taskText,
        completed: false
    });

    taskInput.value = ''; // Reset submission box
    renderTasks(); // Synchronize view state
});

// Function to toggle individual task completion states
window.toggleTask = function(index) {
    tasks[index].completed = !tasks[index].completed;
    renderTasks();
};

// Function to handle cutting tasks completely from our array structures
window.deleteTask = function(index) {
    tasks.splice(index, 1);
    renderTasks();
};