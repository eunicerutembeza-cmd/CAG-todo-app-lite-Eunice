const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const list = document.getElementById('todo-list');

function addTask() {
  const v = input.value.trim();
  if (!v) return;
  const li = document.createElement('li');
  li.className = 'todo-item';
  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.className = 'todo-toggle';
  const text = document.createElement('div');
  text.className = 'todo-text';
  text.textContent = v;
  li.appendChild(checkbox);
  li.appendChild(text);
  list.appendChild(li);
  input.value = '';
  input.focus();
}

const form = document.getElementById('todo-form');
form.addEventListener('submit', (e) => { e.preventDefault(); addTask(); });
addBtn.addEventListener('click', addTask);

list.addEventListener('change', (e) => {
  const target = e.target;
  if (!(target instanceof HTMLInputElement)) return;
  if (target.type !== 'checkbox') return;
  const li = target.closest('li');
  if (!li) return;
  const text = li.querySelector('.todo-text');
  const done = target.checked;
  li.classList.toggle('is-completed', done);
  if (text) {
    text.style.textDecoration = done ? 'line-through' : '';
    text.style.color = done ? 'var(--muted)' : '';
  }
});

list.addEventListener('click', (e) => {
  const t = e.target;
  if (!(t instanceof HTMLElement)) return;
  if (!t.classList.contains('todo-text')) return;
  const li = t.closest('li');
  if (!li) return;
  const cb = li.querySelector('input[type="checkbox"]');
  if (!cb) return;
  cb.checked = !cb.checked;
  cb.dispatchEvent(new Event('change', { bubbles: true }));
});
