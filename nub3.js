const person = {
  age: 19,
  firstname: "Enhtor",
  Lastname: "Sumya",
};
person.getFullName = function () {
  return this.firstname + "  " + this.Lastname;
};
console.log(person.getFullName());
