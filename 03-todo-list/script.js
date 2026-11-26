const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

function addTask() {
  const text = taskInput.value.trim();
  if (!text) return;

  const li = document.createElement("li");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.addEventListener("change", () => {
    span.classList.toggle("completed", checkbox.checked);
  });

  const span = document.createElement("span");
  span.className = "task-text";
  span.textContent = text;

  const upBtn = document.createElement("button");
  upBtn.textContent = "Up";
  upBtn.addEventListener("click", () => {
    if (li.previousElementSibling) {
      taskList.insertBefore(li, li.previousElementSibling);
    }
  });

  const downBtn = document.createElement("button");
  downBtn.textContent = "Down";
  downBtn.addEventListener("click", () => {
    if (li.nextElementSibling) {
      taskList.insertBefore(li.nextElementSibling, li);
    }
  });

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.addEventListener("click", () => {
    li.remove();
  });

  li.append(checkbox, span, upBtn, downBtn, deleteBtn);
  taskList.appendChild(li);
  taskInput.value = "";
}

addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addTask();
});
