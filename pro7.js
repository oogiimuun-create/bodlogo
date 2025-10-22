
let students = [
  { name: "Alice", age: 20, grades: [70, 80, 90] },
  { name: "Bob", age: 22, grades: [60, 65, 70] },
  { name: "Charlie", age: 23, grades: [80, 85, 90] },
  { name: "Dave", age: 21, grades: [50, 60, 55] },
];
let Agrades = students.filter((student) => 75 <= student.grades.reduce((a, b) => a + b, 0) / student.grades.length);
console.log(Agrades);
// let Agrades = students.filter((student) => {
//   let avgGrade = student.grades.reduce((a, b) => a + b, 0) / student.grades.length;  