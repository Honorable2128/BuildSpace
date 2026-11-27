const heading = document.querySelector("#heading")
heading.textContent = "Welcome to our new page"

const paragraph = document.querySelector(".para")
paragraph.textContent = "Learning a skill is the best you can do for your self while you are still young"

const image = document.querySelector(".image img")
image.setAttribute("src", "./image/new.webp")

// styling
heading.style.color = "lightgray"
heading.style.border = "1px solid black"

// text of one list
const changeText = document.querySelectorAll(".text li")
changeText[0].textContent = "New update on coding"