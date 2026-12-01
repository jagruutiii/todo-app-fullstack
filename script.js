

function addTask() {
  let input = document.getElementById("taskInput");
  let taskText = input.value.trim();

  if (taskText === "") {
    alert("Please write a task first!");
    return;
  }

  let li = document.createElement("li");

  let span = document.createElement("span");
  span.textContent = taskText;

  let doneBtn = document.createElement("button");
  doneBtn.textContent = "Done";
  doneBtn.style.background = "green";
  doneBtn.onclick = function() {
    span.style.textDecoration = "line-through";
    span.style.opacity = "0.6";
  };

  let delBtn = document.createElement("button");
  delBtn.textContent = "Delete";
  delBtn.style.background = "red";
  delBtn.onclick = function() {
    li.remove();
  };

  li.appendChild(span);
  li.appendChild(doneBtn);
  li.appendChild(delBtn);
  document.getElementById("taskList").appendChild(li);

  input.value = "";
}

function updateClock() {
  let now = new Date();
  document.getElementById("clock").textContent = now.toLocaleTimeString();
}
setInterval(updateClock, 1000);
updateClock();