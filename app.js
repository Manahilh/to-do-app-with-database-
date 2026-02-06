function addTask() {
    var input = document.getElementById("taskInput");
    var taskText = input.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    var li = document.createElement("li");

    var span = document.createElement("span");
    span.innerText = taskText;

    span.onclick = function () {
        this.style.textDecoration = "line-through";
    };

    var del = document.createElement("span");
    del.innerText = "❌";
    del.className = "delete";

    del.onclick = function () {
        li.remove();
    };

    li.appendChild(span);
    li.appendChild(del);

    document.getElementById("taskList").appendChild(li);

    input.value = "";
}
