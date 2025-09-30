import "./style.css";

const slideEl = document.querySelectorAll(".slide");
const btnNextEl = document.getElementById("next");
const btnPrevEl = document.getElementById("prev");

btnNextEl.addEventListener("click", () => {
  const currentEl = document.querySelector(".current");
  currentEl.classList.remove("current");
  if (currentEl.nextElementSibling) {
    currentEl.nextElementSibling.classList.add("current");
  } else {
    slideEl[0].classList.add("current");
  }
});

btnPrevEl.addEventListener("click", () => {
  const currentEl = document.querySelector(".current");
  currentEl.classList.remove("current");
  if (currentEl.previousElementSibling) {
    currentEl.previousElementSibling.classList.add("current");
  } else {
    slideEl[slideEl.length - 1].classList.add("current");
  }
});

setInterval(() => {
  const currentEl = document.querySelector(".current");
  currentEl.classList.remove("current");
  if (currentEl.nextElementSibling) {
    currentEl.nextElementSibling.classList.add("current");
  } else {
    slideEl[0].classList.add("current");
  }
}, 5000);
