const postCard = () => {
  const url = "https://jsonplaceholder.typicode.com/posts";
  fetch(url)
    .then((res) => res.json())
    //.then((data) => console.log(data));
    .then((data) => {
      displayPostCards(data);
    });
};

const displayPostCards = (posts) => {
  //console.log("postcard");

  //1. get the container and empty the container
  const postContainer2 = document.getElementById("postContainer2");
  postContainer2.innerHTML = "";
  posts.forEach((post) => {
    //2. create html element
    const newPostCard = document.createElement("div");
    /*  newPostCard.innerHTML = ` <div class="postClass">
        <h2>Sample title</h2>
        <p>
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Doloremque
          at odio saepe delectus sequi deserunt sit explicabo consequuntur magni
          rerum!
        </p>
      </div>
    
    `; */
    newPostCard.innerHTML = ` <div class="postClass">
    <h1>All Posts</h1>
        <h2>${post.title}</h2>
        <p>
         ${post.body}
        </p>
      </div>
    
    `;

    //3. add to the container
    postContainer2.append(newPostCard);
  });
};

//postCard();
