 const taskInput =
document.getElementById("taskInput");

const taskDate =
document.getElementById("taskDate");

const addBtn =
document.getElementById("addBtn");

const taskList =
document.getElementById("taskList");

document.getElementById("todayDate")
.innerHTML =
new Date().toLocaleDateString();

let tasks =
JSON.parse(localStorage.getItem("tasks"))
|| [];

Notification.requestPermission();

renderTasks();

addBtn.addEventListener(
"click",
addTask
);

function addTask(){

    if(taskInput.value.trim() === ""){
        alert("Enter a task!");
        return;
    }

    const task = {

        text: taskInput.value,

        date: taskDate.value,

        completed:false,

        favorite:false
    };

    tasks.push(task);

    saveTasks();

    scheduleReminder(task);

    renderTasks();

    taskInput.value = "";
    taskDate.value = "";
}

function renderTasks(){

    taskList.innerHTML = "";

    tasks.forEach((task,index)=>{

        const li =
        document.createElement("li");

        li.classList.add("task");

        if(task.completed){
            li.classList.add("completed");
        }

        li.innerHTML = `

        <div class="left">

            <input
            type="checkbox"
            ${task.completed ? "checked" : ""}>

            <div>

                <div class="task-text">
                    ${task.text}
                </div>

                <div class="task-date">
                    📅 ${task.date || "No date"}
                </div>

            </div>

        </div>

        <div class="actions">

            <button class="star">

                ${task.favorite ? "★" : "☆"}

            </button>

            <button class="delete">
                Delete
            </button>

        </div>
        `;

        const checkbox =
        li.querySelector("input");

        checkbox.addEventListener(
        "change",
        ()=>{

            task.completed =
            !task.completed;

            saveTasks();
            renderTasks();
        });

        const star =
        li.querySelector(".star");

        star.addEventListener(
        "click",
        ()=>{

            task.favorite =
            !task.favorite;

            saveTasks();
            renderTasks();
        });

        const deleteBtn =
        li.querySelector(".delete");

        deleteBtn.addEventListener(
        "click",
        ()=>{

            tasks.splice(index,1);

            saveTasks();

            renderTasks();
        });

        taskList.appendChild(li);
    });

    updateStats();
}

function updateStats(){

    document.getElementById(
    "totalTasks"
    ).innerHTML = tasks.length;

    document.getElementById(
    "completedTasks"
    ).innerHTML =
    tasks.filter(
    task => task.completed
    ).length;
}

function saveTasks(){

    localStorage.setItem(
    "tasks",
    JSON.stringify(tasks)
    );
}

function scheduleReminder(task){

    if(!task.date) return;

    const reminderTime =
    new Date(task.date).getTime();

    const now =
    new Date().getTime();

    const delay =
    reminderTime - now;

    if(delay > 0){

        setTimeout(()=>{

            if(
            Notification.permission
            === "granted"
            ){

                new Notification(
                "☕ Reminder",
                {
                    body: task.text
                });

            }

        },delay);
    }
}