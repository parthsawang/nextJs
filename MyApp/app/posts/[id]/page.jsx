import { notFound } from 'next/navigation'
import Link from 'next/link'

async function getPost(id) {
  const response = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${id}`
  )

  if (!response.ok) {
    return null
  }

  const post = await response.json()

  if (!post || !post.id) {
    return null
  }

  return post
}

export default async function PostPage({ params }) {
  const { id } = await params

  const post = await getPost(id)

  if (!post) {
    notFound()
  }

  return (
    <main className="min-h-screen bg-gray-950 px-4 py-12">
      <article className="mx-auto max-w-3xl">

        {/* Back Button */}
        <Link
          href="/posts"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-gray-400 transition hover:text-blue-400"
        >
          ← Back to Posts
        </Link>

        {/* Post Card */}
        <div className="rounded-2xl border border-gray-800 bg-gray-900 p-6 shadow-xl sm:p-10">

          {/* Post ID */}
          <span className="mb-6 inline-block rounded-lg bg-blue-500/10 px-3 py-1.5 text-xs font-semibold text-blue-400">
            Post #{post.id}
          </span>

          {/* Title */}
          <h1 className="mb-6 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
            {post.title}
          </h1>

          {/* Divider */}
          <div className="mb-6 h-px bg-gray-800" />

          {/* Content */}
          <div className="text-base leading-8 text-gray-300">
            <p>{post.body}</p>
          </div>

          {/* Footer */}
          <div className="mt-10 border-t border-gray-800 pt-6">
            <p className="text-sm text-gray-500">
              Written by User #{post.userId}
            </p>
          </div>

        </div>
      </article>
    </main>
  )
}