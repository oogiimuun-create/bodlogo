const address = {
  street: "homeplaza",
  city: "UB",
  zipCode: 1415,
};
const Student = {
  name: "Erdensaihan",
  age: 14,
  address: address,
};
function Test() {
  return address.street + " ," + address.city + " ," + address.zipCode;
}
console.log(Test());
