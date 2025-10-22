let people = [
  { name: "Bob", age: 35 },
  {
    name: "Charlie",
    age: 28,
  },
];
let filter = people.filter((person) => {
  if (person.age > 30) {
    console.log(person.name);
  }
});
