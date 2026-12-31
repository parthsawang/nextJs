import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-950 px-4">

      <div className="w-full max-w-lg rounded-2xl border border-gray-800 bg-gray-900 p-8 text-center shadow-2xl sm:p-12">

        {/* 404 */}
        <h1 className="mb-4 text-7xl font-extrabold tracking-tight text-blue-500">
          404
        </h1>

        {/* Heading */}
        <h2 className="mb-3 text-2xl font-bold text-white">
          Post Not Found
        </h2>

        {/* Description */}
        <p className="mb-8 text-sm leading-7 text-gray-400">
          Sorry, the post you are looking for does not exist.
          It may have been deleted or the URL might be incorrect.
        </p>

        {/* Back Button */}
        <Link
          href="/posts"
          className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-500 active:scale-95"
        >
          ← Go back to posts
        </Link>

      </div>
    </main>
  )
}