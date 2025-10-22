let people = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 35 },
  { name: "Charlie", age: 40 },
  { name: "Dave", age: 28 },
];

let namesOver30 = people
  .filter((person) => person.age > 30) // 30-аас дээш насны хүмүүсийг шүүнэ
  .map((person) => person.name); // Тэдний нэрийг шинэ массивд хадгална

console.log(namesOver30);
