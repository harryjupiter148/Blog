const title = document.getElementById("title");
const category = document.getElementById("cat");
const description = document.getElementById("desc");
const content1 = document.getElementById("content1");
const content2 = document.getElementById("content2");
const content3 = document.getElementById("content3");
const content4 = document.getElementById("content4");
const content5 = document.getElementById("content5");
const content6 = document.getElementById("content6");

async function getBlogPosts() {
  try {
    const response = await fetch("http://localhost:5500/api/posts");
    const post = await response.json();
    console.log("Blog Post Data:", post);
    if (post.title) {
      title.textContent = post.title;
      category.textContent = post.category;
      description.textContent = post.description;
      content1.textContent = post.content1;
      content2.textContent = post.content2;
      content3.textContent = post.content3;
      content4.textContent = post.content4;
      content5.textContent = post.content5;
      content6.textContent = post.content6;
    }
  } catch (error) {
    console.error("Error fetching blog posts:", error);
  }
}

getBlogPosts();

async function verifyPosts() {
  const posts = await fetch("http://localhost:5500/api/posts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      title: "Test Post",
      category: "Test Category",
      description: "This is a test description.",
      content1: "This is the content for section 1.",
      content2: "This is the content for section 2.",
      content3: "This is the content for section 3.",
      content4: "This is the content for section 4.",
      content5: "This is the content for section 5.",
      content6: "This is the content for section 6.",
    }),
  });

  const postsData = await posts.json();
  console.log("POST Response for verifying posts:", postsData);
}
verifyPosts();
