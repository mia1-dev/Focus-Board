
const TaskStorage = {

    // Read tasks from LocalStorage
    loadTasks() {

        try {

            const savedData = localStorage.getItem("focusboard_tasks");

            if (savedData === null) {
                return null;
            }

            return JSON.parse(savedData);

        } catch (error) {

            console.error("Could not load tasks:", error);

            return null;

        }

    },


    // Save tasks to LocalStorage
    saveTasks(tasks) {

        try {

            const data = JSON.stringify(tasks);

            localStorage.setItem("focusboard_tasks", data);

        } catch (error) {

            console.error("Could not save tasks:", error);

            alert("Your tasks could not be saved.");

        }

    }

};
