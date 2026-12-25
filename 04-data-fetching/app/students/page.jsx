export default async function StudentsPage() {

  const response = await fetch(
    "https://api.vercel.app/blog"
  );

  const posts = await response.json();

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