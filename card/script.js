const nameEl = document.querySelector("#name");
const numberEl = document.querySelector("#number");
const monthEl = document.querySelector("#month");
const yearEl = document.querySelector("#year");
const cvcEl = document.querySelector("#cvc");
const formEl = document.querySelector("form");
const nameError = document.querySelector(".err-name");
const numberError = document.querySelector(".err-number");

formEl.addEventListener("submit", (e) => {
  e.preventDefault();

  const valueEl = nameEl.value.trim();
  if (valueEl === "") {
    nameEl.classList.add("error");
    nameError.textContent = "Empty name";
  } else {
    nameEl.classList.remove("error");
    nameError.textContent = "";
  }

  const valueNumber = numberEl.value.trim();
  if (!/^\d+$/.test(valueNumber)) {
    numberEl.classList.add("error");
    numberError.textContent = "Wrong format, numbers only.";
  } else if (valueNumber.length !== 15) {
    numberEl.classList.add("error");
    numberError.textContent = "input digit must be 15 digit long.";
  } else{
    numberEl.classList.remove("error")
    numberError.textContent = ""
  }
});
