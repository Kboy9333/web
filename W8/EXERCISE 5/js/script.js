// Display tasks
function displayTasks(list) {
  taskList.innerHTML = "";

  for (let i = 0; i < list.length; i++) {
    let task = list[i];
    let item = document.createElement("div");
    item.className = "item";
    item.textContent = task.description;

    if (task.priority === 1) {
      item.style.backgroundColor = "red";
    } else {
      item.style.backgroundColor = "grey";
    }

    taskList.appendChild(item);
  }
}

function addItem() {
  let description = document.getElementById("description");
  let priority = document.getElementById("priority").value;

  if (description.value.trim() === "") {
    return;
  }

  let task = {
    description: description.value.trim(),
    priority: 0
  };

  if (priority === "High") {
    task.priority = 1;
  }

  tasks.push(task);
  displayTasks(tasks);
  description.value = "";
}

// MAIN
let tasks = [
  { description: "Do laundry", priority: 0 },
  { description: "Review JS syntax", priority: 1 },
  { description: "Work on OOP course", priority: 1 },
  { description: "Sleep", priority: 0 }
];

let taskList = document.getElementById("taskList");
let addButton = document.getElementById("addButton");
addButton.addEventListener("click", addItem);

let importantButton = document.getElementById("importantButton");
importantButton.addEventListener("click", function () {
  let important = tasks.filter(function (task) {
    return task.priority === 1;
  });
  displayTasks(important);
});

let notImportantButton = document.getElementById("notImportantButton");
notImportantButton.addEventListener("click", function () {
  let notImportant = tasks.filter(function (task) {
    return task.priority === 0;
  });
  displayTasks(notImportant);
});

let allButton = document.getElementById("allButton");
allButton.addEventListener("click", function () {
  displayTasks(tasks);
});

displayTasks(tasks);
