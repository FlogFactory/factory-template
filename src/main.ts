import "./style.css";

import { greet } from "./greet";

const app = document.querySelector("#app");
if (!app) {
  throw new Error('Expected an element with id="app"');
}

const heading = document.createElement("h1");
heading.textContent = greet("World");
app.append(heading);
