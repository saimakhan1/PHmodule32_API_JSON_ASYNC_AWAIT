const person = {
  name: "Sanaya",
  age: 25,
  address: "Dhanmondi",
};

console.log(person);
console.log("type of person is: " + typeof person);
console.log("**********************");
const personJson = JSON.stringify(person);
console.log(personJson);
console.log("typeof personJSON is: " + typeof personJson);
console.log("**********************");

const personParse = JSON.parse(personJson);
console.log(personParse);
console.log("type of personParse is: " + typeof personParse);
