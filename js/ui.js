
// Display tasks
export function renderTasks(tasks, filter) {

    const taskList = document.getElementById("taskList");
    const emptyMessage = document.getElementById("emptyMessage");

    // Clear previous tasks
    taskList.innerHTML = "";

    // Filter tasks
    let filteredTasks = tasks.filter(task => {

        if (filter === "completed") {
            return task.completed;
        }

        if (filter === "pending") {
            return !task.completed;
        }

        return true;
    });

    // Show empty message
    if (filteredTasks.length === 0) {

        emptyMessage.textContent =
            tasks.length === 0
                ? "No tasks yet. Add your first task!"
                : "No tasks found in this filter.";

        emptyMessage.style.display = "block";

        return;
    }

    emptyMessage.style.display = "none";

    // Create and display each task
    filteredTasks.forEach(task => {

        const li = document.createElement("li");
        li.className = "task-item";

        const title = document.createElement("span");

        title.className = task.completed
            ? "task-title completed"
            : "task-title";

        title.textContent = task.title;

        const actions = document.createElement("div");
        actions.className = "task-actions";

        // Complete button
        const completeBtn = document.createElement("button");

        completeBtn.className = "complete-btn";
        completeBtn.dataset.action = "toggle";
        completeBtn.dataset.id = task.id;

        completeBtn.textContent = task.completed
            ? "Undo"
            : "Complete";

        // Edit button
        const editBtn = document.createElement("button");

        editBtn.className = "edit-btn";
        editBtn.dataset.action = "edit";
        editBtn.dataset.id = task.id;
        editBtn.textContent = "Edit";

        // Delete button
        const deleteBtn = document.createElement("button");

        deleteBtn.className = "delete-btn";
        deleteBtn.dataset.action = "delete";
        deleteBtn.dataset.id = task.id;
        deleteBtn.textContent = "Delete";

        // Add buttons to actions
        actions.append(
            completeBtn,
            editBtn,
            deleteBtn
        );

        li.append(title, actions);

        taskList.appendChild(li);

    });
}


// Display task statistics
export function renderStats(stats) {

    document.getElementById("totalTasks").textContent =
        stats.total;

    document.getElementById("completedTasks").textContent =
        stats.completed;

    document.getElementById("pendingTasks").textContent =
        stats.pending;
}


// Highlight active filter
export function updateActiveFilter(activeFilter) {

    const filterButtons =
        document.querySelectorAll(".filter-btn");

    filterButtons.forEach(button => {

        button.classList.toggle(
            "active",
            button.dataset.filter === activeFilter
        );

    });
}
