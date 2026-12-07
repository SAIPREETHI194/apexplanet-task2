/* ---------- FORM VALIDATION ---------- */
const form = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const messageError = document.getElementById("messageError");
const successMsg = document.getElementById("successMsg");

function isValidEmail(email) {
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return pattern.test(email);
}

function setError(input, errorElement, message) {
  errorElement.textContent = message;
  if (message) {
    input.classList.add("invalid");
  } else {
    input.classList.remove("invalid");
  }
}

form.addEventListener("submit", function (event) {
  event.preventDefault();
  successMsg.textContent = "";

  let valid = true;

  if (nameInput.value.trim() === "") {
    setError(nameInput, nameError, "Name is required.");
    valid = false;
  } else {
    setError(nameInput, nameError, "");
  }

  if (emailInput.value.trim() === "") {
    setError(emailInput, emailError, "Email is required.");
    valid = false;
  } else if (!isValidEmail(emailInput.value.trim())) {
    setError(emailInput, emailError, "Please enter a valid email address.");
    valid = false;
  } else {
    setError(emailInput, emailError, "");
  }

  if (messageInput.value.trim() === "") {
    setError(messageInput, messageError, "Message is required.");
    valid = false;
  } else if (messageInput.value.trim().length < 10) {
    setError(messageInput, messageError, "Message must be at least 10 characters.");
    valid = false;
  } else {
    setError(messageInput, messageError, "");
  }

  if (valid) {
    successMsg.textContent = "Thank you! Your message has been submitted successfully.";
    form.reset();
  }
});

/* ---------- DYNAMIC TO-DO LIST ---------- */
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const todoError = document.getElementById("todoError");

function addTask() {
  const text = taskInput.value.trim();

  if (text === "") {
    todoError.textContent = "Please enter a task.";
    return;
  }
  todoError.textContent = "";

  const li = document.createElement("li");

  const span = document.createElement("span");
  span.textContent = text;
  span.addEventListener("click", function () {
    li.classList.toggle("done");
  });

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.className = "delete-btn";
  deleteBtn.addEventListener("click", function () {
    taskList.removeChild(li);
  });

  li.appendChild(span);
  li.appendChild(deleteBtn);
  taskList.appendChild(li);

  taskInput.value = "";
  taskInput.focus();
}

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addTask();
  }
});