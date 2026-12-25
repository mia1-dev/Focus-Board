
// =====================================
// 1. INITIAL DATA
// =====================================

function getLocalDate(offset = 0) {

    const date = new Date();

    date.setDate(date.getDate() + offset);

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;

}


const sampleTasks = [

    {
        id: "sample-1",
        title: "Complete JavaScript practice",
        description: "Practice DOM manipulation and event listeners.",
        category: "Learning",
        priority: "high",
        dueDate: getLocalDate(),
        completed: false,
        createdAt: "2026-12-25T09:00:00"
    },

    {
        id: "sample-2",
        title: "Read 20 pages of a book",
        description: "Continue reading the current book.",
        category: "Personal",
        priority: "medium",
        dueDate: getLocalDate(1),
        completed: false,
        createdAt: "2026-12-25T10:00:00"
    },

    {
        id: "sample-3",
        title: "Organize university notes",
        description: "Review and organize this week's lectures.",
        category: "University",
        priority: "low",
        dueDate: getLocalDate(-1),
        completed: true,
        createdAt: "2026-12-24T10:00:00"
    }

];


// =====================================
// 2. TASK STATE
// =====================================

const savedTasks = TaskStorage.loadTasks();

let tasks = savedTasks === null ? sampleTasks : savedTasks;

if (savedTasks === null) {
    TaskStorage.saveTasks(tasks);
}

let activeFilter = "all";
let searchQuery = "";
let sortOrder = "newest";


// =====================================
// 3. HELPER FUNCTIONS
// =====================================

function saveAndRender() {

    TaskStorage.saveTasks(tasks);

    renderTasks();

}


function createTaskId() {

    if (window.crypto && window.crypto.randomUUID) {
        return window.crypto.randomUUID();
    }

    return `${Date.now()}-${Math.random()}`;

}


function formatDate(dateString) {

    if (!dateString) {
        return "No due date";
    }

    const today = getLocalDate();

    const tomorrow = getLocalDate(1);

    const yesterday = getLocalDate(-1);

    if (dateString === today) {
        return "Today";
    }

    if (dateString === tomorrow) {
        return "Tomorrow";
    }

    if (dateString === yesterday) {
        return "Yesterday";
    }

    const date = new Date(dateString + "T00:00:00");

    if (Number.isNaN(date.getTime())) {
        return "No due date";
    }

    return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric"
    });

}


// =====================================
// 4. ADD TASK
// =====================================

function addTask(taskData) {

    const newTask = {

        id: createTaskId(),

        title: taskData.title.trim(),

        description: taskData.description.trim(),

        category: taskData.category,

        priority: taskData.priority,

        dueDate: taskData.dueDate,

        completed: false,

        createdAt: new Date().toISOString()

    };

    tasks.unshift(newTask);

    saveAndRender();

}


// =====================================
// 5. UPDATE TASK
// =====================================

function updateTask(id, updatedData) {

    const task = tasks.find(task => task.id === id);

    if (!task) {
        return;
    }

    task.title = updatedData.title.trim();

    task.description = updatedData.description.trim();

    task.category = updatedData.category;

    task.priority = updatedData.priority;

    task.dueDate = updatedData.dueDate;

    saveAndRender();

}


// =====================================
// 6. DELETE TASK
// =====================================

function deleteTask(id) {

    tasks = tasks.filter(task => task.id !== id);

    saveAndRender();

}


// =====================================
// 7. TOGGLE TASK STATUS
// =====================================

function toggleTask(id) {

    const task = tasks.find(task => task.id === id);

    if (!task) {
        return;
    }

    task.completed = !task.completed;

    saveAndRender();

}


// =====================================
// 8. GET A TASK
// =====================================

function getTask(id) {

    return tasks.find(task => task.id === id);

}


// =====================================
// 9. FILTER TASKS
// =====================================

function setFilter(filter) {

    activeFilter = filter;

    renderTasks();

}


// =====================================
// 10. SEARCH TASKS
// =====================================

function setSearch(query) {

    searchQuery = query.toLowerCase().trim();

    renderTasks();

}


// =====================================
// 11. SORT TASKS
// =====================================

function toggleSort() {

    sortOrder = sortOrder === "newest" ? "oldest" : "newest";

    renderTasks();

}


// =====================================
// 12. UPDATE STATISTICS
// =====================================

function updateStatistics() {

    const total = tasks.length;

    const completed = tasks.filter(
        task => task.completed
    ).length;

    const pending = total - completed;

    document.getElementById("totalTasks").textContent = total;

    document.getElementById("completedTasks").textContent = completed;

    document.getElementById("pendingTasks").textContent = pending;

}


// =====================================
// 13. CREATE TASK CARD
// =====================================

function createTaskCard(task) {

    const article = document.createElement("article");

    article.className = task.completed
        ? "task-card completed-task"
        : "task-card";

    article.dataset.taskId = task.id;


    // Checkbox

    const checkbox = document.createElement("button");

    checkbox.type = "button";

    checkbox.className = task.completed
        ? "task-checkbox checked"
        : "task-checkbox";

    checkbox.textContent = task.completed ? "✓" : "";

    checkbox.setAttribute(
        "aria-label",
        task.completed ? "Mark as pending" : "Mark as completed"
    );


    // Task content

    const content = document.createElement("div");

    content.className = "task-content";


    const title = document.createElement("h3");

    title.textContent = task.title;


    const description = document.createElement("p");

    description.textContent = task.description || "No description provided.";


    // Task metadata

    const meta = document.createElement("div");

    meta.className = "task-meta";


    const category = document.createElement("span");

    category.className = "category";

    category.textContent = task.category;


    const priority = document.createElement("span");

    priority.className = `priority ${task.priority}`;

    const priorityLabels = {
        high: "High Priority",
        medium: "Medium Priority",
        low: "Low Priority"
    };

    priority.textContent = priorityLabels[task.priority] || "Normal Priority";


    meta.append(category, priority);

    content.append(title, description, meta);


    // Due date

    const date = document.createElement("div");

    date.className = "task-date";

    date.textContent = formatDate(task.dueDate);


    // Action buttons

    const actions = document.createElement("div");

    actions.className = "task-actions";


    const editButton = document.createElement("button");

    editButton.type = "button";

    editButton.className = "edit-task-btn";

    editButton.textContent = "Edit";

    editButton.setAttribute("aria-label", "Edit task");


    const deleteButton = document.createElement("button");

    deleteButton.type = "button";

    deleteButton.className = "delete-task-btn";

    deleteButton.textContent = "Delete";

    deleteButton.setAttribute("aria-label", "Delete task");


    actions.append(editButton, deleteButton);


    article.append(checkbox, content, date, actions);

    return article;

}


// =====================================
// 14. RENDER TASKS
// =====================================

function renderTasks() {

    const taskList = document.getElementById("taskList");

    taskList.replaceChildren();


    // Filter

    let visibleTasks = tasks.filter(task => {

        if (activeFilter === "pending") {
            return !task.completed;
        }

        if (activeFilter === "completed") {
            return task.completed;
        }

        return true;

    });


    // Search

    visibleTasks = visibleTasks.filter(task => {

        const searchableText = [

            task.title,

            task.description,

            task.category,

            task.priority

        ].join(" ").toLowerCase();

        return searchableText.includes(searchQuery);

    });


    // Sort

    visibleTasks.sort((a, b) => {

        const difference = new Date(a.createdAt) - new Date(b.createdAt);

        return sortOrder === "newest" ? -difference : difference;

    });


    // Empty state

    if (visibleTasks.length === 0) {

        const emptyState = document.createElement("div");

        emptyState.className = "empty-state";

        const heading = document.createElement("h3");

        heading.textContent = "No tasks found";

        const paragraph = document.createElement("p");

        paragraph.textContent = searchQuery
            ? "Try another search term."
            : "Add a new task to get started.";

        emptyState.append(heading, paragraph);

        taskList.appendChild(emptyState);

    }


    // Display tasks

    visibleTasks.forEach(task => {

        const card = createTaskCard(task);

        taskList.appendChild(card);

    });


    // Update statistics

    updateStatistics();


    // Update sort button

    const sortButton = document.getElementById("sortBtn");

    sortButton.textContent = sortOrder === "newest"
        ? "⇅ Newest first"
        : "⇅ Oldest first";

}


// =====================================
// 15. PUBLIC API
// =====================================

window.Tasks = {

    addTask,

    updateTask,

    deleteTask,

    toggleTask,

    getTask,

    setFilter,

    setSearch,

    toggleSort,

    renderTasks

};
