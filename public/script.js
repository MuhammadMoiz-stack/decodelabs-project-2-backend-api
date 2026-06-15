document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    lucide.createIcons();

    // DOM Elements
    const taskList = document.getElementById('task-list');
    const emptyState = document.getElementById('empty-state');
    const taskForm = document.getElementById('task-form');
    const taskModal = document.getElementById('task-modal');
    const addTaskBtn = document.getElementById('add-task-btn');
    const closeModal = document.getElementById('close-modal');
    const cancelTask = document.getElementById('cancel-task');
    const modalTitle = document.getElementById('modal-title');
    const saveTaskBtn = document.getElementById('save-task');
    const apiIndicator = document.getElementById('api-indicator');
    const apiText = document.getElementById('api-text');
    const currentDateEl = document.getElementById('current-date');
    const taskSearch = document.getElementById('task-search');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const toastContainer = document.getElementById('toast-container');

    // Stats Elements
    const totalTasksEl = document.getElementById('total-tasks');
    const completedTasksEl = document.getElementById('completed-tasks');
    const pendingTasksEl = document.getElementById('pending-tasks');
    const completionRateEl = document.getElementById('completion-rate');

    // State
    let tasks = [];
    let filteredTasks = [];
    let currentFilter = 'all';
    let isEditing = false;
    let editId = null;

    // Set Current Date
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    currentDateEl.textContent = new Date().toLocaleDateString('en-US', options);

    // API Base URL
    const API_URL = '/api/tasks';

    // Fetch All Tasks
    async function fetchTasks() {
        try {
            const response = await fetch(API_URL);
            const result = await response.json();
            
            if (result.success) {
                tasks = result.data;
                updateAPIStatus(true);
                applyFilterAndSearch();
                updateStats();
            }
        } catch (error) {
            console.error('Error fetching tasks:', error);
            updateAPIStatus(false);
            showToast('Failed to connect to server', 'error');
        }
    }

    // Update API Status Indicator
    function updateAPIStatus(online) {
        if (online) {
            apiIndicator.className = 'status-indicator online';
            apiText.textContent = 'API Connected';
        } else {
            apiIndicator.className = 'status-indicator offline';
            apiText.textContent = 'API Offline';
        }
    }

    // Update Stats
    function updateStats() {
        const total = tasks.length;
        const completed = tasks.filter(t => t.status === 'Completed').length;
        const pending = tasks.filter(t => t.status === 'Pending').length;
        const rate = total > 0 ? Math.round((completed / total) * 100) : 0;

        animateCounter(totalTasksEl, total);
        animateCounter(completedTasksEl, completed);
        animateCounter(pendingTasksEl, pending);
        completionRateEl.textContent = `${rate}%`;
    }

    // Animate Counter
    function animateCounter(el, target) {
        let current = parseInt(el.textContent) || 0;
        const duration = 500;
        const step = Math.ceil((target - current) / (duration / 16));
        
        if (current === target) return;

        const timer = setInterval(() => {
            current += step;
            if ((step > 0 && current >= target) || (step < 0 && current <= target)) {
                el.textContent = target;
                clearInterval(timer);
            } else {
                el.textContent = current;
            }
        }, 16);
    }

    // Render Tasks
    function renderTasks() {
        taskList.innerHTML = '';
        
        if (filteredTasks.length === 0) {
            emptyState.classList.remove('hidden');
            return;
        }

        emptyState.classList.add('hidden');
        
        filteredTasks.forEach(task => {
            const taskEl = document.createElement('div');
            taskEl.className = 'task-item';
            taskEl.innerHTML = `
                <div class="task-info">
                    <h3 class="task-title">${task.title}</h3>
                    <p class="task-desc">${task.description}</p>
                    <div class="task-meta">
                        <span class="badge badge-priority-${task.priority}">${task.priority}</span>
                        <span class="badge badge-status-${task.status}">${task.status}</span>
                        <span class="current-date" style="font-size: 0.75rem">
                            <i data-lucide="calendar" style="width: 12px; display: inline; vertical-align: middle;"></i>
                            ${new Date(task.createdAt).toLocaleDateString()}
                        </span>
                    </div>
                </div>
                <div class="task-actions">
                    <button class="action-btn edit" onclick="editTask(${task.id})">
                        <i data-lucide="edit-3"></i>
                    </button>
                    <button class="action-btn delete" onclick="deleteTask(${task.id})">
                        <i data-lucide="trash-2"></i>
                    </button>
                </div>
            `;
            taskList.appendChild(taskEl);
        });
        
        lucide.createIcons();
    }

    // Filter and Search Logic
    function applyFilterAndSearch() {
        const searchTerm = taskSearch.value.toLowerCase();
        
        filteredTasks = tasks.filter(task => {
            const matchesSearch = task.title.toLowerCase().includes(searchTerm) || 
                                 task.description.toLowerCase().includes(searchTerm);
            const matchesFilter = currentFilter === 'all' || task.status === currentFilter;
            
            return matchesSearch && matchesFilter;
        });
        
        renderTasks();
    }

    // Toast Notifications
    function showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        const icon = type === 'success' ? 'check-circle' : 'alert-circle';
        
        toast.innerHTML = `
            <i data-lucide="${icon}"></i>
            <span>${message}</span>
        `;
        
        toastContainer.appendChild(toast);
        lucide.createIcons();

        setTimeout(() => {
            toast.style.animation = 'slideIn 0.3s ease-in reverse forwards';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    // Modal Controls
    addTaskBtn.addEventListener('click', () => {
        isEditing = false;
        editId = null;
        modalTitle.textContent = 'Create New Task';
        saveTaskBtn.textContent = 'Create Task';
        taskForm.reset();
        taskModal.classList.add('active');
    });

    const closeTaskModal = () => {
        taskModal.classList.remove('active');
    };

    closeModal.addEventListener('click', closeTaskModal);
    cancelTask.addEventListener('click', closeTaskModal);

    // Form Submission
    taskForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const taskData = {
            title: document.getElementById('title').value,
            description: document.getElementById('description').value,
            priority: document.getElementById('priority').value,
            status: document.getElementById('status').value
        };

        try {
            let response;
            if (isEditing) {
                response = await fetch(`${API_URL}/${editId}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(taskData)
                });
            } else {
                response = await fetch(API_URL, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(taskData)
                });
            }

            const result = await response.json();
            
            if (result.success) {
                showToast(isEditing ? 'Task updated successfully' : 'Task created successfully');
                closeTaskModal();
                fetchTasks();
            } else {
                showToast(result.message || 'Action failed', 'error');
            }
        } catch (error) {
            showToast('Server error', 'error');
        }
    });

    // Global Action Functions (exposed to window for inline onclick)
    window.editTask = (id) => {
        const task = tasks.find(t => t.id === id);
        if (!task) return;

        isEditing = true;
        editId = id;
        
        document.getElementById('title').value = task.title;
        document.getElementById('description').value = task.description;
        document.getElementById('priority').value = task.priority;
        document.getElementById('status').value = task.status;
        
        modalTitle.textContent = 'Edit Task';
        saveTaskBtn.textContent = 'Update Task';
        taskModal.classList.add('active');
    };

    window.deleteTask = async (id) => {
        if (!confirm('Are you sure you want to delete this task?')) return;

        try {
            const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
            const result = await response.json();
            
            if (result.success) {
                showToast('Task deleted');
                fetchTasks();
            } else {
                showToast(result.message, 'error');
            }
        } catch (error) {
            showToast('Server error', 'error');
        }
    };

    // Filter Button Clicks
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            applyFilterAndSearch();
        });
    });

    // Search Input
    taskSearch.addEventListener('input', applyFilterAndSearch);

    // Initial Load
    fetchTasks();
});
