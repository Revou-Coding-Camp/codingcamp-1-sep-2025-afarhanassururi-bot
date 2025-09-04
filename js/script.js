const todoInput = document.getElementById('todo-input');
const dateInput = document.getElementById('date-input');
const addBtn = document.getElementById('add-btn');
const filterBtn = document.getElementById('filter-btn');
const deleteAllBtn = document.getElementById('delete-all-btn');
const todoList = document.getElementById('todo-list');

let todos = [];

// Add new task
addBtn.addEventListener('click', () => {
    const task = todoInput.value.trim();
    const date = dateInput.value;

    if (!task || !date) {
        alert('Please enter a task and a due date!');
        return;
    }

    todos.push({ task, date, status: 'Pending' });
    renderTodos();

    todoInput.value = '';
    dateInput.value = '';
});

// Delete task
function deleteTask(index) {
    todos.splice(index, 1);
    renderTodos();
}

// Mark as done
function toggleStatus(index) {
    todos[index].status = todos[index].status === 'Pending' ? 'Done' : 'Pending';
    renderTodos();
}

// Delete all tasks
deleteAllBtn.addEventListener('click', () => {
    todos = [];
    renderTodos();
});

// Render tasks to table
function renderTodos() {
    todoList.innerHTML = '';
    todos.forEach((todo, index) => {
        todoList.innerHTML += `
            <tr>
                <td>${todo.task}</td>
                <td>${todo.date}</td>
                <td>${todo.status}</td>
                <td>
                    <button onclick="toggleStatus(${index})">Toggle</button>
                    <button onclick="deleteTask(${index})">Delete</button>
                </td>
            </tr>
        `;
    });
}

// Filter (example: show only pending)
filterBtn.addEventListener('click', () => {
    const filtered = todos.filter(todo => todo.status === 'Pending');
    todoList.innerHTML = '';
    filtered.forEach((todo, index) => {
        todoList.innerHTML += `
            <tr>
                <td>${todo.task}</td>
                <td>${todo.date}</td>
                <td>${todo.status}</td>
                <td>
                    <button onclick="toggleStatus(${index})">Toggle</button>
                    <button onclick="deleteTask(${index})">Delete</button>
                </td>
            </tr>
        `;
    });
});