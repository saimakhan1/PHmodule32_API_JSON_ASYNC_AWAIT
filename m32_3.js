/* const result = fetch("https://jsonplaceholder.typicode.com/todos/1")
  .then((response) => response.json())
  .then((json) => console.log(json));

console.log(result); */

const loadData = () => {
  const result = fetch("https://jsonplaceholder.typicode.com/todos/1")
    //promise of response
    .then((response) => response.json())
    //promise of json data
    .then((data) => console.log(data));

  console.log(result);
};

/* const loadPost = () => {
  const url = "https://jsonplaceholder.typicode.com/posts";
  fetch(url)
    .then((res) => res.json())
    //.then((json) => console.log(json));
    .then((json) => displayPost(json));
};

const displayPost = (posts) => {
  //  console.log(posts);
  posts.forEach((post) => {
    console.log(post);
  });
}; */
