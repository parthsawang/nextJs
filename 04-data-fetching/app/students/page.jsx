import { cacheLife } from "next/cache";

async function getStudents() {
  "use cache";

  cacheLife("hours");

  const res = await fetch("https://api.example.com/students");

 const posts = await res.json();


  return (
    <div>
      <h1>Blog Posts</h1>

      {posts.map((post) => (
        <div key={post.id}>
          <h2>{post.title}</h2>
        </div>
      ))}
    </div>
  );
}

export default getStudents;