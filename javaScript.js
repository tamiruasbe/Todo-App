// Load data from LocalStorage
let todos = JSON.parse(localStorage.getItem("thinkboard_todos")) || [];
let currentEditId = null;

const todoList = document.getElementById("todo-list");
const todoInput = document.getElementById("todo-input");
const dateDisplay = document.getElementById("date-display");

// Display Date
dateDisplay.innerText = new Date().toLocaleDateString("en-US", {
  weekday: "long",
  month: "short",
  day: "numeric",
});

function saveToLocal() {
  localStorage.setItem("thinkboard_todos", JSON.stringify(todos));
}

function renderTodos() {
  todoList.innerHTML = "";
  todos.forEach((todo, index) => {
    const li = document.createElement("li");
    li.className = `todo-item ${todo.completed ? "completed" : ""}`;
    li.innerHTML = `
            <span class="todo-text">${todo.text}</span>
            <div class="item-actions">
                <button class="action-btn btn-edit" onclick="openEdit(${index})"><i class='bx bx-edit-alt'></i></button>
                <button class="action-btn btn-delete" onclick="deleteTask(${index})"><i class='bx bx-trash'></i></button>
            </div>
        `;
    todoList.appendChild(li);
  });
}

function addTask() {
  const text = todoInput.value.trim();
  if (text) {
    todos.push({ text, completed: false });
    todoInput.value = "";
    saveToLocal();
    renderTodos();
  }
}

todoInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTask();
});

function deleteTask(index) {
  todos.splice(index, 1);
  saveToLocal();
  renderTodos();
}

function openEdit(index) {
  currentEditId = index;
  document.getElementById("editInput").value = todos[index].text;
  document.getElementById("editModal").style.display = "flex";
}

function closeModal() {
  document.getElementById("editModal").style.display = "none";
}

function saveEdit() {
  const newText = document.getElementById("editInput").value.trim();
  if (newText) {
    todos[currentEditId].text = newText;
    saveToLocal();
    renderTodos();
    closeModal();
  }
}

renderTodos();
