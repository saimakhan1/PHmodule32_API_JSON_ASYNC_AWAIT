//with async and await see the output
// here, hello and true is consoled later because async and await is used to complete the fetch function first
const loadData = async () => {
  const url = await fetch("https://jsonplaceholder.typicode.com/todos/1")
    .then((res) => res.json())
    .then((data) => console.log(data));

  console.log("Hello");
  console.log(true);
};

loadData();
