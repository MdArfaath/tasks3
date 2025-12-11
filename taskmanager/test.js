const tm = require('./taskmanager');

// Add tasks
tm.addTask("Learn JavaScript");
tm.addTask("Practice CAPM");
tm.addTask("Build Task Manager");

// Search tasks
console.log("Search 'learn':", tm.searchTask("learn"));

// Mark one completed
tm.completeTask(1);

// Count completed
console.log("Completed tasks:", tm.countCompletedTasks());

// Remove a task
console.log(tm.removeTask(2));

// Print all tasks
console.log("All Tasks:", tm.getAll());
