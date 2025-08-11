document.addEventListener("DOMContentLoaded", loadTasks);

const taskInput = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");

addBtn.addEventListener("click", addTask);
taskList.addEventListener("click", handleTaskActions);

function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText === "") return alert("Please enter a task");

    const task = { text: taskText, completed: false };
    saveTask(task);
    renderTask(task);

    taskInput.value = "";
}

function renderTask(task) {
    const li = document.createElement("li");
    if (task.completed) li.classList.add("completed");
    li.innerHTML = `
        <span>${task.text}</span>
        <button class="delete-btn">X</button>
    `;
    li.addEventListener("click", toggleComplete);
    taskList.appendChild(li);
}

function handleTaskActions(e) {
    if (e.target.classList.contains("delete-btn")) {
        const li = e.target.parentElement;
        removeTask(li.firstElementChild.textContent);
        li.remove();
    }
}

function toggleComplete(e) {
    if (e.target.tagName === "BUTTON") return;
    const li = e.target.closest("li");
    li.classList.toggle("completed");
    updateTaskStatus(li.firstElementChild.textContent, li.classList.contains("completed"));
}

function saveTask(task) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach(renderTask);
}

function removeTask(taskText) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks = tasks.filter(t => t.text !== taskText);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateTaskStatus(taskText, completed) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks = tasks.map(t => t.text === taskText ? { ...t, completed } : t);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
