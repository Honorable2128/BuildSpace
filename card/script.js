const nameEl = document.querySelector("#name");
const numberEl = document.querySelector("#number");
const monthEl = document.querySelector("#month");
const yearEl = document.querySelector("#year");
const cvcEl = document.querySelector("#cvc");
const formEl = document.querySelector("form");
const nameError = document.querySelector(".err-name");
const numberError = document.querySelector(".err-number");
const detailEl = document.querySelector(".err-detail");
const cvcError = document.querySelector(".err-cvc");
  
formEl.addEventListener("submit", (e) => {
  e.preventDefault();

  const valueEl = nameEl.value.trim();
  if (valueEl === "") {
    nameEl.classList.add("error");
    nameError.textContent = "Can't be blank";
  } else if (!/^[A-Za-z\s]+$/.test(valueEl)) {
    nameEl.classList.add("error");
    nameError.textContent = "Contain letter only";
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
  } else {
    numberEl.classList.remove("error");
    numberError.textContent = "";
  }

  const valueMonth = monthEl.value.trim();
  const month = Number(valueMonth);

  if (
    valueMonth.length !== 2 ||
    monthEl === "" ||
    !Number.isInteger(month) ||
    month < 1 ||
    valueMonth > 12
  ) {
    monthEl.classList.add("error");
    detailEl.textContent = "contain only number-Invalid format";
  } else {
    monthEl.classList.remove("error");
    detailEl.textContent = "";
  }

  const valueYear = yearEl.value.trim();

  if (valueYear === "") {
    yearEl.classList.add("error");
    detailEl.textContent = "Can't be empty";
  } else if (!/^\d+$/.test(valueYear)) {
    yearEl.classList.add("error");
    detailEl.textContent = "Enter 2 digit, only number";
  } else if (valueYear < 26) {
    yearEl.classList.add("error");
    detailEl.textContent = "Card has expired";
  } else {
    yearEl.classList.remove("error");
    detailEl.textContent = "";
  }

  const cvcValidate = cvcEl.value.trim();

  if (cvcValidate === "") {
    cvcEl.classList.add("error");
    cvcError.textContent = "Can't be empty";
  } else if (cvcValidate !== 3) {
    cvcEl.classList.add("error");
    cvcError.textContent = "Check cvc correctly";
  } else if (!/^\d+$/.test(cvcValidate)) {
    cvcEl.classList.add("error");
    cvcError.textContent = "Enter 3 digit number only";
  }
});
