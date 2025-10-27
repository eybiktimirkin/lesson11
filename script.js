const btn = document.getElementById("btn");
const input = document.getElementById("text");
const square = document.getElementById("square");
const e_btn = document.getElementById("e_btn");
const input1 = document.getElementById("range");
const circle = document.getElementById("circle");

btn.addEventListener("click", function () {
  const color = input.value.trim();
  square.style.backgroundColor = color;
  e_btn.style.display = "none";
});

input1.addEventListener("input", function () {
  const size = input1.value;
  circle.style.width = size + "%";
  circle.style.height = size + "%";
});
