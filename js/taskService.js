
// Store all tasks
let tasks = [];

// Add a new task
export function addTask(title) {

    const newTask = {
        id: Date.now().toString() + Math.random().toString(16).slice(2),
        title: title,
        completed: false
    };

    tasks.push(newTask);

    return tasks;
}

// Get all tasks
export function getTasks() {
    return tasks;
}

// Edit a task
export function editTask(id, newTitle) {

    tasks = tasks.map(task => {

        if (task.id === id) {
            return {
                ...task,
                title: newTitle
            };
        }

        return task;
    });

    return tasks;
}

// Delete a task
export function deleteTask(id) {

    tasks = tasks.filter(task => task.id !== id);

    return tasks;
}

// Complete or undo a task
export function toggleTask(id) {

    tasks = tasks.map(task => {

        if (task.id === id) {
            return {
                ...task,
                completed: !task.completed
            };
        }

        return task;
    });

    return tasks;
}

// Calculate task statistics
export function getStats() {

    return tasks.reduce((stats, task) => {

        stats.total++;

        if (task.completed) {
            stats.completed++;
        } else {
            stats.pending++;
        }

        return stats;

    }, {
        total: 0,
        completed: 0,
        pending: 0
    });
}
