
// Import task operations
import {
    addTask,
    getTasks,
    editTask,
    deleteTask,
    toggleTask,
    getStats
} from "./taskService.js";

// Import UI functions
import {
    renderTasks,
    renderStats,
    updateActiveFilter
} from "./ui.js";

// Import quote API
import {
    fetchRandomQuote
} from "./quoteService.js";


// Select HTML elements
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const refreshQuote = document.getElementById("refreshQuote");


// Application state
let currentFilter = "all";


// Update the application UI
function updateUI() {

    const tasks = getTasks();

    renderTasks(tasks, currentFilter);

    const stats = getStats();

    renderStats(stats);
}


// Add a task
taskForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const title = taskInput.value.trim();

    // Validate input
    if (title === "") {
        alert("Please enter a task!");
        return;
    }

    // Add task
    addTask(title);

    // Clear input
    taskInput.value = "";

    // Update UI
    updateUI();

});


// Handle task actions using event delegation
taskList.addEventListener("click", function(event) {

    const button = event.target.closest("button[data-action]");

    if (!button) {
        return;
    }

    const id = button.dataset.id;
    const action = button.dataset.action;

    // Complete or undo task
    if (action === "toggle") {

        toggleTask(id);

    }

    // Edit task
    else if (action === "edit") {

        const task = getTasks().find(task => task.id === id);

        if (!task) {
            return;
        }

        const newTitle = prompt(
            "Edit your task:",
            task.title
        );

        if (newTitle === null) {
            return;
        }

        const trimmedTitle = newTitle.trim();

        if (trimmedTitle === "") {
            alert("Task name cannot be empty!");
            return;
        }

        editTask(id, trimmedTitle);

    }

    // Delete task
    else if (action === "delete") {

        const confirmDelete = confirm(
            "Are you sure you want to delete this task?"
        );

        if (!confirmDelete) {
            return;
        }

        deleteTask(id);

    }

    // Refresh UI
    updateUI();

});


// Handle task filters
const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {

    button.addEventListener("click", function() {

        currentFilter = this.dataset.filter;

        updateActiveFilter(currentFilter);

        updateUI();

    });

});


// Fetch and display a random quote
async function loadQuote() {

    const quoteText = document.getElementById("quoteText");
    const quoteAuthor = document.getElementById("quoteAuthor");

    quoteText.textContent = "Loading quote...";
    quoteAuthor.textContent = "";

    try {

        const quote = await fetchRandomQuote();

        quoteText.textContent = `"${quote.quote}"`;
        quoteAuthor.textContent = `— ${quote.author}`;

    }

    catch (error) {

        console.error("Quote Error:", error);

        quoteText.textContent =
            "Stay focused and keep moving forward!";

        quoteAuthor.textContent =
            "— TaskFlow";

    }

}


// Load another quote
refreshQuote.addEventListener("click", loadQuote);


// Initialize application
updateUI();

loadQuote();
