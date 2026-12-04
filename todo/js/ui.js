// ui.js: builds and updates the HTML. Nothing else. (No fetch here.)

const listEl = document.getElementById("todo-list");
const statusEl = document.getElementById("status");
const countEl = document.getElementById("count");
const formEl = document.getElementById("todo-form");
const inputEl = document.getElementById("todo-title");
const formErrorEl = document.getElementById("form-error");

export function showLoading() {
  listEl.innerHTML = "";
  countEl.textContent = "";
  statusEl.textContent = "Loading tasks...";
  statusEl.className = "status";
}

export function showError(message) {
  listEl.innerHTML = "";
  countEl.textContent = "";
  statusEl.textContent = message;
  statusEl.className = "status status-error";
}

export function showEmpty() {
  listEl.innerHTML = "";
  statusEl.textContent = "No tasks yet. Add one above!";
  statusEl.className = "status";
}

export function clearStatus() {
  statusEl.textContent = "";
  statusEl.className = "status";
}

export function renderCount(todos) {
  const done = todos.filter((t) => t.completed).length;
  countEl.textContent = `${done} of ${todos.length} completed`;
}

// Rebuilds the whole list from the data. Call it after every change.
export function renderTodos(todos, onToggle, onDelete) {
  listEl.innerHTML = "";

  if (todos.length === 0) {
    showEmpty();
    renderCount(todos);
    return;
  }

  clearStatus();

  todos.forEach((todo) => {
    const li = document.createElement("li");
    li.className = "todo-item" + (todo.completed ? " completed" : "");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.completed;
    checkbox.setAttribute("aria-label", `Mark "${todo.title}" as complete`);
    checkbox.addEventListener("change", () => onToggle(todo.id));

    const title = document.createElement("span");
    title.className = "todo-title";
    title.textContent = todo.title; // textContent keeps user input safe

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => onDelete(todo.id));

    li.append(checkbox, title, deleteBtn);
    listEl.appendChild(li);
  });

  renderCount(todos);
}

export function showFormError(message) {
  formErrorEl.textContent = message;
  inputEl.focus();
}

export function clearFormError() {
  formErrorEl.textContent = "";
}

export function clearInput() {
  inputEl.value = "";
  inputEl.focus();
}

// main.js passes in a function; ui.js hooks it to the form and hands it the typed title.
export function bindForm(onSubmit) {
  formEl.addEventListener("submit", (event) => {
    event.preventDefault();
    onSubmit(inputEl.value);
  });
}