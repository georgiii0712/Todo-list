const taskCount = document.getElementById("taskCount");
const clearCompleted =document.getElementById("clearCompleted");
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const searchInput =document.getElementById("searchInput");
const dueDate = document.getElementById("dueDate");
const themeBtn = document.getElementById("themeBtn");
const allBtn = document.getElementById("allBtn");
const activeBtn = document.getElementById("activeBtn");
const completedBtn = document.getElementById("completedBtn");
const sortBtn =
document.getElementById("sortBtn");
let tasks = [];
let currentFilter = "all";
let searchText = "";
// Load saved tasks
const savedTasks = localStorage.getItem("tasks");

if (savedTasks) {
    tasks = JSON.parse(savedTasks);
}

displayTasks();

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark");
    themeBtn.textContent = "☀️ Light Mode";
}

// Add Task
addBtn.addEventListener("click", addTask);

function addTask() {
    const text = taskInput.value.trim();

    if (text === "") return;

    const task = {
        id: Date.now(),
        text: text,
        completed: false,
        dueDate: dueDate.value
    };

    tasks.push(task);

    saveTasks();
    displayTasks();

    taskInput.value = "";
    dueDate.value = "";
}

// Save Tasks
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
function updateTaskCount() {

    const activeTasks = tasks.filter(
        task => !task.completed
    ).length;

    taskCount.textContent =
        `${activeTasks} task(s) remaining`;
}
// Display Tasks
function displayTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks;
if (searchText !== "") {

    filteredTasks =
    filteredTasks.filter(task =>
        task.text
        .toLowerCase()
        .includes(searchText)
    );

}
    if (currentFilter === "active") {
        filteredTasks = tasks.filter(task => !task.completed);
    }

    if (currentFilter === "completed") {
        filteredTasks = tasks.filter(task => task.completed);
    }

    filteredTasks.forEach(task => {

        const li = document.createElement("li");

        li.setAttribute("data-id", task.id);

        li.innerHTML = `
          <input
    type="checkbox"
    class="complete-checkbox"
    aria-label="Mark task as completed"
    ${task.completed ? "checked" : ""}
> 
                   <span class="
    ${task.completed ? "completed" : ""}
    ${
        task.dueDate &&
        task.dueDate < new Date().toISOString().split("T")[0] &&
        !task.completed
            ? "overdue"
            : ""
    }
">
    ${task.text}
    <br>
    <small>
        Due: ${task.dueDate || "No Due Date"}
    </small>
</span>

            <button class="edit-btn">Edit</button>
            <button class="delete-btn">Delete</button>
        `;

        taskList.appendChild(li);
    });updateTaskCount();
}

// Event Delegation
taskList.addEventListener("click", function(e) {

    const li = e.target.closest("li");

    if (!li) return;

    const id = Number(li.getAttribute("data-id"));

    // Complete
    if (e.target.classList.contains("complete-checkbox")) {

        tasks.forEach(task => {
            if (task.id === id) {
                task.completed = e.target.checked;
            }
        });

        saveTasks();
        displayTasks();
    }

    // Edit
    if (e.target.classList.contains("edit-btn")) {

        const newText = prompt("Edit Task");

        if (newText && newText.trim() !== "") {

            tasks.forEach(task => {
                if (task.id === id) {
                    task.text = newText.trim();
                }
            });

            saveTasks();
            displayTasks();
        }
    }

    // Delete
    if (e.target.classList.contains("delete-btn")) {

        tasks = tasks.filter(task => task.id !== id);

        saveTasks();
        displayTasks();
    }
});

// Filters
allBtn.addEventListener("click", () => {
    currentFilter = "all";
    displayTasks();
});

activeBtn.addEventListener("click", () => {
    currentFilter = "active";
    displayTasks();
});

completedBtn.addEventListener("click", () => {
    currentFilter = "completed";
    displayTasks();
});
clearCompleted.addEventListener("click", () => {

    tasks = tasks.filter(
        task => !task.completed
    );

    saveTasks();
    displayTasks();

});
searchInput.addEventListener("input", () => {

    searchText =
    searchInput.value.toLowerCase();

    displayTasks();

});
sortBtn.addEventListener("click", () => {

    tasks.sort((a,b) => {

        if(!a.dueDate) return 1;
        if(!b.dueDate) return -1;

        return new Date(a.dueDate)
             - new Date(b.dueDate);

    });

    saveTasks();
    displayTasks();

});
themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){

        themeBtn.textContent = "☀️ Light Mode";
        localStorage.setItem("theme", "dark");

    }else{

        themeBtn.textContent = "🌙 Dark Mode";
        localStorage.setItem("theme", "light");
    }

});