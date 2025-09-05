//without async and await see the output
// JS executes the things what takes to be executed less time
// in this code, hello and true is printed first
const loadData = () => {
  const url = fetch("https://jsonplaceholder.typicode.com/todos/1")
    .then((res) => res.json())
    .then((data) => console.log(data));

  console.log("Hello");
  console.log(true);
};

loadData();
