"use cache"
export default async function PostsPage() {
  try {
    const response = await fetch(
      'https://jsonplaceholder.typicode.com/posts'
    )

    if (!response.ok) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-950 px-4">
          <div className="w-full max-w-md rounded-2xl border border-red-500/20 bg-gray-900 p-8 text-center shadow-xl">
            <h1 className="mb-3 text-2xl font-bold text-red-400">
              Something went wrong!
            </h1>
            <p className="text-gray-400">
              Unable to fetch posts. Please try again later.
            </p>
          </div>
        </div>
      )
    }

    const posts = await response.json()

    return (
      <main className="min-h-screen bg-gray-950 px-4 py-12">
        <div className="mx-auto max-w-5xl">

          {/* Header */}
          <div className="mb-10">
            <h1 className="text-4xl font-bold tracking-tight text-white">
              All Posts
            </h1>
            <p className="mt-2 text-gray-400">
              Explore the latest posts and updates.
            </p>
          </div>

          {/* Posts Grid */}
          <div className="grid gap-6 sm:grid-cols-2">

            {posts.slice(0, 10).map((post) => (
              <article
                key={post.id}
                className="group rounded-xl border border-gray-800 bg-gray-900 p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/5"
              >
                <span className="mb-4 inline-block rounded-md bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-400">
                  Post #{post.id}
                </span>

                <h2 className="mb-3 text-lg font-semibold leading-relaxed text-white transition group-hover:text-blue-400">
                  {post.title}
                </h2>

                <p className="text-sm leading-7 text-gray-400">
                  {post.body}
                </p>
              </article>
            ))}

          </div>
        </div>
      </main>
    )
  } catch (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-950 px-4">
        <div className="w-full max-w-md rounded-2xl border border-red-500/20 bg-gray-900 p-8 text-center shadow-xl">
          <div className="mb-4 text-4xl">!</div>

          <h1 className="mb-3 text-2xl font-bold text-red-400">
            Something went wrong!
          </h1>

          <p className="text-gray-400">
            Unable to connect to the server. Please try again later.
          </p>
        </div>
      </div>
    )
  }
}