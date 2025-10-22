const num1 = document.getElementById("input1");
const num2 = document.getElementById("input2");
const plus = document.getElementById("button1");
const equals = document.getElementById("button");
const out = document.getElementById("output");

let sum = 0;

plus.addEventListener("click", () => {
  let a = Number(num1.value);
  let b = Number(num2.value);
  sum = a * b;
  console.log(sum);
});

console.log();

equals.addEventListener("click", () => {});
