const form = document.querySelector("#signup-form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");
const successMessage = document.querySelector("#success-message");

const MIN_PASSWORD_LENGTH = 8; 

function showError(field, message) {
  document.querySelector(`#${field}-error`).textContent = message;
}

function clearErrors() {
  document.querySelectorAll(".error").forEach(function (er) {
    er.textContent = "";
  });
  successMessage.textContent = "";
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validate(values) {
  const errors = {};

  if (values.name === "") {
    errors.name = "Please enter your name.";
  }

  if (values.email === "") {
    errors.email = "Please enter your email.";
  } else if (!isValidEmail(values.email)) {
    errors.email = "Please enter a valid email, like name@example.com.";
  }

  if (values.password === "") {
    errors.password = "Please enter a password.";
  } else if (values.password.length < MIN_PASSWORD_LENGTH) {
    errors.password = `Password must be at least ${MIN_PASSWORD_LENGTH} characters. You've typed ${values.password.length}.`;
  }

  return errors;
}

function handleSubmit(event) {
  event.preventDefault(); 

  clearErrors();

  const values = {
    name: nameInput.value.trim(),
    email: emailInput.value.trim(),
    password: passwordInput.value,
  };

  const errors = validate(values);
  const fields = Object.keys(errors);

  if (fields.length > 0) {
    fields.forEach((field) => showError(field, errors[field]));
    return; 
  }

  successMessage.textContent = `Welcome, ${values.name}! Your account was created.`;
  form.reset();
}

form.addEventListener("submit", handleSubmit);