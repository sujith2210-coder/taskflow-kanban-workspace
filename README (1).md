# TaskFlow – Collaborative Sprint & Kanban Workspace

A Kanban board built with plain HTML, CSS and JavaScript as part of my SkillMe remote web development internship.

## Week 2 – Interactive Board

- Add tasks (empty titles are rejected)
- Move tasks left/right between **To Do → In Progress → Done**
- Delete tasks with a confirmation prompt
- Column counts always match the data
- Stretch goal: double-click a task title to edit it (Enter to save, Esc to cancel)

## How it works

- All tasks live in a `tasks` array of objects: `{ id, title, priority, status }`
- `render()` rebuilds every column from that array, so the page never drifts from the data
- One click listener on the board uses **event delegation** (`event.target` + `data-id` / `data-action`) to handle the dynamically created buttons

## Run it

Open `index.html` in a browser. No build step or dependencies.

## Files

- `index.html` – page structure
- `style.css` – styling
- `script.js` – app logic
