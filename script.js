
function addTask() {
    const input = document.getElementById("taskInput");
    const task = input.value;

    if (task.trim() === "") {
        alert("Please enter a task!");
        return;
    }

    const list = document.getElementById("taskList");

    const item = document.createElement("li");
    item.textContent = task;
    item.addEventListener("click", function () {
    item.style.textDecoration = "line-through";
});
    list.appendChild(item);

    input.value = "";
}
