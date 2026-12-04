To-Do App
What it does: Loads 10 tasks from the JSONPlaceholder API and lets you add, complete and delete tasks, with a "x of y completed" count and loading, error and empty states. Changes live in memory only; a refresh reloads from the API.

API used: https://jsonplaceholder.typicode.com/todos?_limit=10

Files:

js/api.js: fetches the tasks and turns failures into readable error messages. Never touches the DOM.

js/ui.js: builds and updates the HTML (list, count, messages, form). Never calls fetch.

js/main.js: holds the tasks in memory, connects api.js and ui.js, and handles add/complete/delete.

Run it: open the folder in VS Code and use Live Server (address starts with http://127.0.0.1). Opening index.html directly will not work because ES modules are blocked on file://.
