const h1 = document.getElementById("number");
const b1 = document.getElementById("button1");
const b2 = document.getElementById("button2");
const b3 = document.getElementById("button3");
let sum = 0;

b1.addEventListener("click", function () {
  sum = sum - 1;
  h1.textContent = sum;
  if (sum < 0) {
    h1.style.color = "red";
  }
});

b3.addEventListener("click", function () {
  sum = sum + 1;
  h1.textContent = sum;
  if (sum > 0) {
    h1.style.color = "green";
  }
});
b2.addEventListener("click", function () {
  sum = 0;
  h1.textContent = sum;
  if (sum == 0) {
    h1.style.color = "black";
  }
});
