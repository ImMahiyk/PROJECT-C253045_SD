// main.js: the only file that connects api.js and ui.js.
import { fetchTodos } from "./api.js";
import {
  showLoading,
  showError,
  renderTodos,
  showFormError,
  clearFormError,
  clearInput,
  bindForm,
} from "./ui.js";

let todos = [];   // the data lives in memory only
let nextId = 1000; // ids for new tasks (API ids are 1 to 10)

function render() {
  renderTodos(todos, handleToggle, handleDelete);
}

function handleToggle(id) {
  todos = todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t));
  render();
}

function handleDelete(id) {
  todos = todos.filter((t) => t.id !== id);
  render();
}

function handleAdd(rawTitle) {
  const title = rawTitle.trim();
  if (title === "") {
    showFormError("Please type a task before adding it.");
    return;
  }
  clearFormError();
  todos = [...todos, { id: nextId++, title, completed: false }];
  clearInput();
  render();
}

async function init() {
  bindForm(handleAdd);
  showLoading();
  try {
    todos = await fetchTodos();
    render();
  } catch (err) {
    showError(err.message);
  }
}

init();