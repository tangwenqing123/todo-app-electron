const taskInput = document.getElementById('taskInput');
const prioritySelect = document.getElementById('prioritySelect');
const addBtn = document.getElementById('addBtn');
const clearCompletedBtn = document.getElementById('clearCompletedBtn');
const clearAllBtn = document.getElementById('clearAllBtn');
const taskList = document.getElementById('taskList');
const totalCount = document.getElementById('totalCount');
const pendingCount = document.getElementById('pendingCount');
const completedCount = document.getElementById('completedCount');

let tasks = [];

function loadTasks() {
    const stored = localStorage.getItem('tasks');
    if (stored) {
        tasks = JSON.parse(stored);
    }
    renderTasks();
}

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function renderTasks() {
    taskList.innerHTML = '';

    if (tasks.length === 0) {
        taskList.innerHTML = '<li class="empty-message">🎉 还没有任务！点击上方输入框开始添加你的待办事项吧~</li>';
    } else {
        tasks.forEach((task, index) => {
            const priority = task.priority || 'medium';
            const priorityText = { high: '高', medium: '中', low: '低' }[priority];
            const li = document.createElement('li');
            li.className = `priority-${priority} ${task.completed ? 'completed' : ''}`;
            li.innerHTML = `
                <input type="checkbox" class="checkbox" ${task.completed ? 'checked' : ''} data-index="${index}">
                <span class="priority-badge ${priority}">${priorityText}</span>
                <span class="task-text">${escapeHtml(task.text)}</span>
                <div class="task-actions">
                    <button class="edit-btn" data-index="${index}">✏️ 编辑</button>
                    <button class="delete-btn" data-index="${index}">🗑️ 删除</button>
                </div>
            `;
            taskList.appendChild(li);
        });
    }

    updateStats();
}

function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const pending = total - completed;

    totalCount.textContent = total;
    completedCount.textContent = completed;
    pendingCount.textContent = pending;
}

function addTask(text, priority) {
    if (text.trim() === '') return;

    tasks.push({
        text: text.trim(),
        priority: priority || 'medium',
        completed: false
    });

    saveTasks();
    renderTasks();
    taskInput.value = '';
    prioritySelect.value = 'medium';
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
}

function clearCompleted() {
    tasks = tasks.filter(t => !t.completed);
    saveTasks();
    renderTasks();
}

function clearAll() {
    if (tasks.length === 0) return;
    if (confirm('确定要清空所有任务吗？此操作无法撤销！')) {
        tasks = [];
        saveTasks();
        renderTasks();
    }
}

function editTask(index, newText) {
    if (newText.trim() === '') return;
    tasks[index].text = newText.trim();
    saveTasks();
    renderTasks();
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

addBtn.addEventListener('click', () => {
    addTask(taskInput.value, prioritySelect.value);
});

taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask(taskInput.value, prioritySelect.value);
    }
});

taskList.addEventListener('change', (e) => {
    if (e.target.classList.contains('checkbox')) {
        const index = parseInt(e.target.dataset.index);
        toggleTask(index);
    }
});

taskList.addEventListener('click', (e) => {
    if (e.target.classList.contains('delete-btn')) {
        const index = parseInt(e.target.dataset.index);
        deleteTask(index);
    } else if (e.target.classList.contains('edit-btn')) {
        const index = parseInt(e.target.dataset.index);
        const task = tasks[index];
        const li = e.target.closest('li');
        const priority = task.priority || 'medium';
        const priorityText = { high: '高', medium: '中', low: '低' }[priority];
        
        li.innerHTML = `
            <input type="checkbox" class="checkbox" ${task.completed ? 'checked' : ''} data-index="${index}">
            <span class="priority-badge ${priority}">${priorityText}</span>
            <input type="text" class="edit-input" value="${escapeHtml(task.text)}" data-index="${index}">
            <div class="task-actions">
                <button class="edit-btn confirm" data-index="${index}">✅ 确定</button>
                <button class="delete-btn cancel" data-index="${index}">❌ 取消</button>
            </div>
        `;
        
        const editInput = li.querySelector('.edit-input');
        editInput.focus();
        editInput.select();
    } else if (e.target.classList.contains('confirm')) {
        const index = parseInt(e.target.dataset.index);
        const editInput = e.target.closest('li').querySelector('.edit-input');
        editTask(index, editInput.value);
    } else if (e.target.classList.contains('cancel')) {
        renderTasks();
    }
});

taskList.addEventListener('keypress', (e) => {
    if (e.target.classList.contains('edit-input') && e.key === 'Enter') {
        const index = parseInt(e.target.dataset.index);
        editTask(index, e.target.value);
    }
});

clearCompletedBtn.addEventListener('click', clearCompleted);
clearAllBtn.addEventListener('click', clearAll);

document.addEventListener('DOMContentLoaded', loadTasks);