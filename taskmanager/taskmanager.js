// Simple Task Manager Module

let tasks = [];          // Stores all task objects
let nextId = 1;          // Auto-increment ID


function addTask(name) {
  const newTask = {
    id: nextId++,
    title: name,
    completed: false
  };

  tasks = [...tasks, newTask];
  return newTask;
}


function removeTask(id) {
  const exists = tasks.find(t => t.id === id);
  if (!exists) return `Task ID ${id} not found`;

  tasks = tasks.filter(t => t.id !== id);
  return `Task ID ${id} removed`;
}


function searchTask(keyword) {
  return tasks.filter(t =>
    t.title.toLowerCase().includes(keyword.toLowerCase())
  );
}


function countCompletedTasks() {
  return tasks.reduce((count, t) => {
    return t.completed ? count + 1 : count;
  }, 0);
}


function completeTask(id) {
  tasks = tasks.map(t =>
    t.id === id ? { ...t, completed: true } : t
  );

  return `Task ${id} marked completed`;
}


module.exports = {
  addTask,
  removeTask,
  searchTask,
  countCompletedTasks,
  completeTask,
  getAll: () => tasks
};