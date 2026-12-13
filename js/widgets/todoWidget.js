
/* =========================================
   HISAE OS — TO DO WIDGET
   MACBOOK REMINDERS AESTHETIC
========================================= */

const STORAGE_KEY = "hisae-todo-list";


/* =========================================
   DEFAULT TASKS
========================================= */

const defaultTasks = [
    {
        id: "homework",
        text: "always do ur homework!!",
        completed: false
    },
    {
        id: "focus",
        text: "stay focused & determined !!",
        completed: false
    },
    {
        id: "water",
        text: "remember to drink water <3",
        completed: false
    },
    {
        id: "selfcare",
        text: "take a little time for yourself ♡",
        completed: false
    }
];


/* =========================================
   LOAD SAVED TASKS
========================================= */

function getTasks() {

    try {

        const saved = JSON.parse(
            localStorage.getItem(STORAGE_KEY)
        );

        if (!Array.isArray(saved)) {
            return defaultTasks.map(task => ({ ...task }));
        }

        // Preserve newly added default tasks
        return defaultTasks.map(task => {

            const existing = saved.find(
                item => item.id === task.id
            );

            return existing
                ? { ...task, completed: !!existing.completed }
                : { ...task };

        });

    } catch {
        return defaultTasks.map(task => ({ ...task }));
    }

}


/* =========================================
   SAVE TASKS
========================================= */

function saveTasks(tasks) {

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(tasks)
    );

}


/* =========================================
   CREATE WIDGET
========================================= */

export function createTodoWidget() {

    return `
        <div class="todo-widget">

            <!-- LEFT DECORATION -->

            <div class="todo-sidebar">

                <div class="todo-flower">
                    🌸
                </div>

                <div class="todo-number" data-todo-count>
                    4
                </div>

                <div class="todo-decoration">
                    ✧ ♡
                </div>

            </div>


            <!-- TASK LIST -->

            <div class="todo-main">

                <div
                    class="todo-list"
                    data-todo-list
                ></div>

                <div class="todo-footer">
                    LITTLE REMINDERS FOR TODAY
                </div>

            </div>

        </div>
    `;
}


/* =========================================
   INITIALIZE WIDGET
========================================= */

export function initTodoWidget(container) {

    const list = container.querySelector("[data-todo-list]");
    const counter = container.querySelector("[data-todo-count]");

    let tasks = getTasks();


    /* =====================================
       RENDER TASKS
    ===================================== */

    function render() {

        list.replaceChildren();

        tasks.forEach((task, index) => {

            const row = document.createElement("div");

            row.className = "todo-row";

            if (task.completed) {
                row.classList.add("is-completed");
            }

            const checkbox = document.createElement("button");

            checkbox.type = "button";
            checkbox.className = "todo-checkbox";

            checkbox.dataset.taskId = task.id;

            checkbox.setAttribute(
                "aria-label",
                task.completed
                    ? `Mark ${task.text} as incomplete`
                    : `Complete ${task.text}`
            );

            checkbox.setAttribute(
                "aria-pressed",
                String(task.completed)
            );

            const text = document.createElement("span");

            text.className = "todo-text";
            text.textContent = task.text;

            row.append(checkbox, text);

            list.appendChild(row);

            // Dotted separator
            if (index !== tasks.length - 1) {

                const separator = document.createElement("div");

                separator.className = "todo-separator";

                list.appendChild(separator);

            }

        });

        const remaining = tasks.filter(
            task => !task.completed
        ).length;

        counter.textContent = remaining;

    }


    /* =====================================
       TOGGLE TASK
    ===================================== */

    list.addEventListener("click", event => {

        const row = event.target.closest(".todo-row");

        if (!row) return;

        const taskId = row.querySelector(
            "[data-task-id]"
        )?.dataset.taskId;

        if (!taskId) return;

        const task = tasks.find(
            item => item.id === taskId
        );

        if (!task) return;

        task.completed = !task.completed;

        saveTasks(tasks);

        render();

    });


    render();

}
