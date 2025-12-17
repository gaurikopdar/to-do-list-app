const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

function addTask() {
    if (taskInput.value === "") {
        alert("Please enter a task!");
        return;
    }

    const li = document.createElement("li");
    li.innerHTML = `
        <span onclick="toggleTask(this)">${taskInput.value}</span>
        <div class="task-buttons">
            <span onclick="deleteTask(this)">❌</span>
        </div>
    `;

    taskList.appendChild(li);
    taskInput.value = "";
}

function deleteTask(element) {
    element.parentElement.parentElement.remove();
}

function toggleTask(element) {
    element.parentElement.classList.toggle("completed");
}
