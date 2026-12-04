// api.js: talks to the API. Nothing else. (No document access here.)

const API_URL = "https://jsonplaceholder.typicode.com/todos?_limit=10";

export async function fetchTodos() {
  let response;
  try {
    response = await fetch(API_URL);
  } catch (err) {
    throw new Error("Could not reach the server. Check your internet connection and try again.");
  }

  if (!response.ok) {
    throw new Error("The server had a problem sending your tasks. Please try again later.");
  }

  try {
    return await response.json();
  } catch (err) {
    throw new Error("We received a reply we could not understand. Please try again later.");
  }
}