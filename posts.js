const loadPost = () => {
  const url = "https://jsonplaceholder.typicode.com/posts";
  fetch(url)
    .then((res) => res.json())
    //.then((data) => console.log(data));
    .then((data) => {
      displayPosts(data);
    });
};

// array of objects
const displayPosts = (posts) => {
  //console.log(posts);
  //1. get the container
  const postContainer = document.getElementById("post-container");
  postContainer.innerHTML = "";
  console.log(postContainer);
  posts.forEach((post) => {
    // console.log(post);
    //console.log(post.title + "\n" + post.id);
    //2. create html element
    const li = document.createElement("li");
    li.innerText = post.title;
    //3. add li into the container
    postContainer.appendChild(li);
  });
};
