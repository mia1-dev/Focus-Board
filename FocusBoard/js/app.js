
// =====================================
// 1. DOM ELEMENTS
// =====================================

const addTaskBtn = document.getElementById("addTaskBtn");

const searchInput = document.getElementById("searchInput");

const taskList = document.getElementById("taskList");

const filterButtons = document.querySelectorAll(".filter-btn");

const sortBtn = document.getElementById("sortBtn");

const navigationLinks = document.querySelectorAll(".nav-link");

const statsContainer = document.querySelector(".stats-container");

const pageTitle = document.querySelector(".page-heading h1");

const breadcrumb = document.querySelector(".breadcrumb");

const welcomeText = document.querySelector(".welcome-text");

const sectionTitle = document.querySelector(".section-header h2");

const sectionDescription = document.querySelector(".section-header p");


// =====================================
// 2. MODAL CREATION
// =====================================

function openTaskModal(task = null) {

    const isEditing = task !== null;

    const overlay = document.createElement("div");

    overlay.className = "modal-overlay";

    overlay.innerHTML = `

        <div class="task-modal">

            <div class="modal-header">

                <div>
                    <h2>${isEditing ? "Edit Task" : "Create New Task"}</h2>
                    <p>Fill in the details below.</p>
                </div>

                <button type="button" class="close-modal-btn">
                    &times;
                </button>

            </div>


            <form id="taskForm">

                <div class="form-group">

                    <label for="taskTitle">Task Title *</label>

                    <input
                        type="text"
                        id="taskTitle"
                        name="title"
                        placeholder="What needs to be done?"
                        maxlength="100"
                        required
                    >

                </div>


                <div class="form-group">

                    <label for="taskDescription">Description</label>

                    <textarea
                        id="taskDescription"
                        name="description"
                        placeholder="Add some details..."
                        rows="3"
                        maxlength="500"
                    ></textarea>

                </div>


                <div class="form-row">

                    <div class="form-group">

                        <label for="taskCategory">Category</label>

                        <select id="taskCategory" name="category">

                            <option value="Learning">Learning</option>

                            <option value="University">University</option>

                            <option value="Personal">Personal</option>

                            <option value="Work">Work</option>

                            <option value="Other">Other</option>

                        </select>

                    </div>


                    <div class="form-group">

                        <label for="taskPriority">Priority</label>

                        <select id="taskPriority" name="priority">

                            <option value="low">Low</option>

                            <option value="medium">Medium</option>

                            <option value="high">High</option>

                        </select>

                    </div>

                </div>


                <div class="form-group">

                    <label for="taskDueDate">Due Date</label>

                    <input
                        type="date"
                        id="taskDueDate"
                        name="dueDate"
                    >

                </div>


                <div class="modal-actions">

                    <button
                        type="button"
                        class="cancel-btn"
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        class="save-task-btn"
                    >
                        ${isEditing ? "Save Changes" : "Create Task"}
                    </button>

                </div>

            </form>

        </div>

    `;


    document.body.appendChild(overlay);


    // Fill form when editing

    if (isEditing) {

        document.getElementById("taskTitle").value = task.title;

        document.getElementById("taskDescription").value = task.description;

        document.getElementById("taskCategory").value = task.category;

        document.getElementById("taskPriority").value = task.priority;

        document.getElementById("taskDueDate").value = task.dueDate || "";

    }


    // Focus title input

    document.getElementById("taskTitle").focus();


    // Close modal

    function closeModal() {

        overlay.remove();

        document.removeEventListener("keydown", handleEscape);

    }


    function handleEscape(event) {

        if (event.key === "Escape") {
            closeModal();
        }

    }


    document.addEventListener("keydown", handleEscape);


    overlay.querySelector(".close-modal-btn").addEventListener(
        "click",
        closeModal
    );

    overlay.querySelector(".cancel-btn").addEventListener(
        "click",
        closeModal
    );


    overlay.addEventListener("click", event => {

        if (event.target === overlay) {
            closeModal();
        }

    });


    // =====================================
    // 3. FORM SUBMISSION
    // =====================================

    const form = document.getElementById("taskForm");

    form.addEventListener("submit", event => {

        event.preventDefault();


        const formData = {

            title: document.getElementById("taskTitle").value,

            description: document.getElementById("taskDescription").value,

            category: document.getElementById("taskCategory").value,

            priority: document.getElementById("taskPriority").value,

            dueDate: document.getElementById("taskDueDate").value

        };


        if (isEditing) {

            Tasks.updateTask(task.id, formData);

        } else {

            Tasks.addTask(formData);

        }


        closeModal();

    });

}


// =====================================
// 4. ADD TASK BUTTON
// =====================================

addTaskBtn.addEventListener("click", () => {

    openTaskModal();

});

// =====================================
// 5. PAGE NAVIGATION
// =====================================

let activePage = "dashboard";

function updatePageUI() {

    // Update active sidebar item
    navigationLinks.forEach(link => {

        link.classList.toggle(
            "active",
            link.dataset.page === activePage
        );

    });


    // Dashboard
    if (activePage === "dashboard") {

        pageTitle.textContent = "Dashboard";

        breadcrumb.textContent = "Workspace / Overview";

        welcomeText.textContent =
            "Here's your productivity overview.";

        sectionTitle.textContent = "All Tasks";

        sectionDescription.textContent =
            "A quick look at everything on your board.";

        statsContainer.style.display = "";

    }


    // My Tasks
    else if (activePage === "my-tasks") {

        pageTitle.textContent = "My Tasks";

        breadcrumb.textContent = "Workspace / Tasks";

        welcomeText.textContent =
            "Manage all your tasks in one place.";

        sectionTitle.textContent = "All Tasks";

        sectionDescription.textContent =
            "Keep track of your daily activities.";

        statsContainer.style.display = "none";

    }


    // Completed
    else if (activePage === "completed") {

        pageTitle.textContent = "Completed";

        breadcrumb.textContent = "Workspace / Completed";

        welcomeText.textContent =
            "Review the tasks you've finished.";

        sectionTitle.textContent = "Completed Tasks";

        sectionDescription.textContent =
            "All your successfully completed tasks.";

        statsContainer.style.display = "none";

    }

}


// =====================================
// 6. FILTER BUTTONS
// =====================================

function updateFilterUI(filter) {

    filterButtons.forEach(button => {

        button.classList.toggle(
            "active",
            button.dataset.filter === filter
        );

    });

}


// Filter button events

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const filter = button.dataset.filter;

        // Select the appropriate page
        activePage = filter === "completed"
            ? "completed"
            : "my-tasks";

        updatePageUI();

        updateFilterUI(filter);

        Tasks.setFilter(filter);

    });

});


// =====================================
// 7. SIDEBAR NAVIGATION
// =====================================

navigationLinks.forEach(link => {

    link.addEventListener("click", event => {

        event.preventDefault();

        const page = link.dataset.page;

        activePage = page;

        updatePageUI();


        if (page === "dashboard") {

            Tasks.setFilter("all");

            updateFilterUI("all");

        }

        else if (page === "my-tasks") {

            Tasks.setFilter("all");

            updateFilterUI("all");

        }

        else if (page === "completed") {

            Tasks.setFilter("completed");

            updateFilterUI("completed");

        }

    });

});



// =====================================
// 8. SORT
// =====================================

sortBtn.addEventListener("click", () => {

    Tasks.toggleSort();

});


// =====================================
// 9. TASK ACTIONS
// =====================================

taskList.addEventListener("click", event => {


    const taskCard = event.target.closest(".task-card");

    if (!taskCard) {
        return;
    }


    const taskId = taskCard.dataset.taskId;


    // Toggle completed status

    if (event.target.closest(".task-checkbox")) {

        Tasks.toggleTask(taskId);

        return;

    }


    // Edit task

    if (event.target.closest(".edit-task-btn")) {

        const task = Tasks.getTask(taskId);

        if (task) {
            openTaskModal(task);
        }

        return;

    }


    // Delete task

    if (event.target.closest(".delete-task-btn")) {

        const confirmed = confirm(
            "Are you sure you want to delete this task?"
        );

        if (confirmed) {
            Tasks.deleteTask(taskId);
        }

    }

});


// =====================================
// 10. INITIAL RENDER
// =====================================

activePage = "dashboard";

updatePageUI();

updateFilterUI("all");

Tasks.setFilter("all");