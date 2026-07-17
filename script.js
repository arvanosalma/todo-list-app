// ===============================
// 1. Ambil elemen dari HTML
// ===============================

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const priorityInput = document.getElementById("priorityInput");
const deadlineInput = document.getElementById("deadlineInput");

const todoList = document.getElementById("todoList");
const doneList = document.getElementById("doneList");
const lateList = document.getElementById("lateList");

const deleteAllButton = document.getElementById("deleteAllButton");

const currentDay = document.getElementById("currentDay");
const currentDate = document.getElementById("currentDate");

// ===============================
// 2. Array untuk menyimpan data task
// ===============================

let tasks = [];

// ===============================
// 3. Menampilkan hari dan tanggal
// ===============================

function showCurrentTime() {
  const today = new Date();

  const dayName = today.toLocaleDateString("id-ID", {
    weekday: "long"
  });

  const fullDate = today.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  currentDay.textContent = dayName;
  currentDate.textContent = fullDate;
}

showCurrentTime();

// ===============================
// 4. Format tanggal task dibuat
// ===============================

function getFormattedDate() {
  const today = new Date();

  return today.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}

function formatDeadlineDate(deadline) {
    if (!deadline) {
      return "";
    }
  
    const date = new Date(deadline + "T00:00:00");
  
    return date.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  }

// ===============================
// 5. Cek apakah task sudah overdue
// ===============================

function isTaskOverdue(task) {
  if (!task.deadline || task.done) {
    return false;
  }

  const today = new Date();
  const todayDateOnly = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  );

  const deadlineDate = new Date(task.deadline + "T00:00:00");

  return deadlineDate < todayDateOnly;
}

// ===============================
// 6. Tambah task baru
// ===============================

taskForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const taskText = taskInput.value.trim();
  const priority = priorityInput.value;
  const deadline = deadlineInput.value;

  if (taskText === "") {
    alert("Tugas tidak boleh kosong!");
    return;
  }

  if (priority === "") {
    alert("Silakan pilih level prioritas!");
    return;
  }

  const newTask = {
    id: Date.now(),
    text: taskText,
    priority: priority,
    deadline: deadline,
    createdAt: getFormattedDate(),
    done: false
  };

  tasks.push(newTask);

  taskInput.value = "";
  priorityInput.value = "";
  deadlineInput.value = "";

  renderTasks();
});

// ===============================
// 7. Menampilkan task ke halaman
// ===============================

function renderTasks() {
  todoList.innerHTML = "";
  doneList.innerHTML = "";
  lateList.innerHTML = "";

  const todoTasks = tasks.filter(function (task) {
    return task.done === false;
  });

  const doneTasks = tasks.filter(function (task) {
    return task.done === true;
  });

  const overdueTasks = tasks.filter(function (task) {
    return isTaskOverdue(task);
  });

  if (todoTasks.length === 0) {
    todoList.innerHTML = "<p>Belum ada tugas.</p>";
  }

  if (doneTasks.length === 0) {
    doneList.innerHTML = "<p>Belum ada tugas selesai.</p>";
  }

  if (overdueTasks.length === 0) {
    lateList.innerHTML = "<p>Tidak ada tugas yang terlambat.</p>";
  }

  todoTasks.forEach(function (task) {
    const taskElement = createTaskElement(task);
    todoList.appendChild(taskElement);
  });

  doneTasks.forEach(function (task) {
    const taskElement = createTaskElement(task);
    doneList.appendChild(taskElement);
  });

  overdueTasks.forEach(function (task) {
    const taskElement = createTaskElement(task);
    lateList.appendChild(taskElement);
  });
}

// ===============================
// 8. Membuat elemen task
// ===============================

function createTaskElement(task) {
  const taskItem = document.createElement("div");
  taskItem.classList.add("task-item");

  if (task.done) {
    taskItem.classList.add("done");
  }

  const taskHeader = document.createElement("div");
  taskHeader.classList.add("task-header");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = task.done;

  checkbox.addEventListener("change", function () {
    toggleDone(task.id);
  });

  const taskText = document.createElement("p");
  taskText.classList.add("task-text");
  taskText.textContent = task.text;

  taskHeader.appendChild(checkbox);
  taskHeader.appendChild(taskText);

  const taskInfo = document.createElement("p");
  taskInfo.classList.add("task-info");

  if (task.deadline) {
    taskInfo.textContent = `Dibuat: ${task.createdAt} | Deadline: ${formatDeadlineDate(task.deadline)}`;
  } else {
    taskInfo.textContent = `Dibuat: ${task.createdAt}`;
  }

  const priorityBadge = document.createElement("span");
  priorityBadge.classList.add("priority");
  priorityBadge.classList.add(task.priority.toLowerCase());
  priorityBadge.textContent = task.priority;

  const deleteButton = document.createElement("button");
  deleteButton.classList.add("delete-btn");
  deleteButton.textContent = "Delete";

  deleteButton.addEventListener("click", function () {
    deleteTask(task.id);
  });

  taskItem.appendChild(taskHeader);
  taskItem.appendChild(taskInfo);
  taskItem.appendChild(priorityBadge);
  taskItem.appendChild(deleteButton);

  if (isTaskOverdue(task)) {
    taskItem.classList.add("overdue");
  
    const overdueText = document.createElement("p");
    overdueText.classList.add("status-late");
    overdueText.textContent = "Status: Overdue / Late";
    taskItem.appendChild(overdueText);
  }

  return taskItem;
}

// ===============================
// 9. Mengubah status task menjadi Done
// ===============================

function toggleDone(taskId) {
  tasks = tasks.map(function (task) {
    if (task.id === taskId) {
      return {
        ...task,
        done: !task.done
      };
    }

    return task;
  });

  renderTasks();
}

// ===============================
// 10. Menghapus satu task
// ===============================

function deleteTask(taskId) {
  tasks = tasks.filter(function (task) {
    return task.id !== taskId;
  });

  renderTasks();
}

// ===============================
// 11. Menghapus semua task
// ===============================

deleteAllButton.addEventListener("click", function () {
  const confirmDelete = confirm("Apakah kamu yakin ingin menghapus semua task?");

  if (confirmDelete) {
    tasks = [];
    renderTasks();
  }
});

// ===============================
// 12. Render awal
// ===============================

renderTasks();