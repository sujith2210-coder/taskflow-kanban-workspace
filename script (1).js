// ---------- Data: the single source of truth ----------
const STATUSES = ['todo', 'doing', 'done'];

let tasks = [
  { id: 1, title: 'Design the board layout', priority: 'high',   status: 'done'  },
  { id: 2, title: 'Add JavaScript interactivity', priority: 'high', status: 'doing' },
  { id: 3, title: 'Write the README',       priority: 'medium', status: 'todo'  },
  { id: 4, title: 'Record demo video',      priority: 'low',    status: 'todo'  }
];

// ---------- DOM references ----------
const form = document.getElementById('task-form');
const titleInput = document.getElementById('task-title');
const priorityInput = document.getElementById('task-priority');
const errorMsg = document.getElementById('form-error');
const board = document.getElementById('board');

// ---------- Rendering ----------
function createCard(task) {
  const index = STATUSES.indexOf(task.status);

  const card = document.createElement('div');
  card.className = `card ${task.priority}`;
  card.dataset.id = task.id;

  const title = document.createElement('div');
  title.className = 'card-title';
  title.dataset.id = task.id;
  title.title = 'Double-click to edit';
  title.textContent = task.title; // textContent keeps user input safe

  const priority = document.createElement('div');
  priority.className = 'card-priority';
  priority.textContent = `${task.priority} priority`;

  const actions = document.createElement('div');
  actions.className = 'card-actions';

  const left = document.createElement('button');
  left.textContent = '←';
  left.dataset.action = 'left';
  left.dataset.id = task.id;
  left.setAttribute('aria-label', 'Move left');
  left.disabled = index === 0;

  const right = document.createElement('button');
  right.textContent = '→';
  right.dataset.action = 'right';
  right.dataset.id = task.id;
  right.setAttribute('aria-label', 'Move right');
  right.disabled = index === STATUSES.length - 1;

  const del = document.createElement('button');
  del.textContent = 'Delete';
  del.className = 'delete';
  del.dataset.action = 'delete';
  del.dataset.id = task.id;

  actions.append(left, right, del);
  card.append(title, priority, actions);
  return card;
}

function render() {
  STATUSES.forEach(status => {
    const column = document.getElementById(status);
    column.innerHTML = '';

    const columnTasks = tasks.filter(t => t.status === status);
    columnTasks.forEach(t => column.appendChild(createCard(t)));

    if (columnTasks.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'empty';
      empty.textContent = 'No tasks here';
      column.appendChild(empty);
    }

    document.getElementById(`count-${status}`).textContent = columnTasks.length;
  });
}

// ---------- Actions (change data, then render) ----------
function addTask(title, priority) {
  tasks.push({ id: Date.now(), title, priority, status: 'todo' });
  render();
}

function moveTask(id, direction) {
  const task = tasks.find(t => t.id === id);
  if (!task) return;
  const newIndex = STATUSES.indexOf(task.status) + direction;
  if (newIndex < 0 || newIndex >= STATUSES.length) return;
  task.status = STATUSES[newIndex];
  render();
}

function deleteTask(id) {
  if (!confirm('Delete this task?')) return;
  tasks = tasks.filter(t => t.id !== id);
  render();
}

// ---------- Events ----------
form.addEventListener('submit', event => {
  event.preventDefault();
  const title = titleInput.value.trim();

  if (!title) {
    errorMsg.textContent = 'Please enter a task title.';
    titleInput.focus();
    return;
  }

  errorMsg.textContent = '';
  addTask(title, priorityInput.value);
  form.reset();
  priorityInput.value = 'medium';
  titleInput.focus();
});

// Event delegation: one listener on the board handles every button
board.addEventListener('click', event => {
  const button = event.target.closest('button[data-action]');
  if (!button) return;

  const id = Number(button.dataset.id);
  const action = button.dataset.action;

  if (action === 'left') moveTask(id, -1);
  else if (action === 'right') moveTask(id, 1);
  else if (action === 'delete') deleteTask(id);
});

// Stretch goal: double-click a title to edit it
board.addEventListener('dblclick', event => {
  const titleEl = event.target.closest('.card-title');
  if (!titleEl || titleEl.querySelector('input')) return;

  const id = Number(titleEl.dataset.id);
  const task = tasks.find(t => t.id === id);

  const input = document.createElement('input');
  input.type = 'text';
  input.value = task.title;
  titleEl.textContent = '';
  titleEl.appendChild(input);
  input.focus();
  input.select();

  let finished = false;
  const save = () => {
    if (finished) return;
    finished = true;
    const newTitle = input.value.trim();
    if (newTitle) task.title = newTitle; // empty edit keeps old title
    render();
  };

  input.addEventListener('blur', save);
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter') save();
    if (e.key === 'Escape') { input.value = task.title; save(); }
  });
});

// First draw
render();
