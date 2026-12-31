'use client'

import { useActionState } from 'react'
import { createPost } from '../action'

const initialState = {
  error: null,
  success: false
}

export default function CreatePost() {
  const [state, formAction, isPending] = useActionState(
    createPost,
    initialState
  )

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center px-4 py-12">

      <form
        action={formAction}
        className="w-full max-w-lg space-y-6 rounded-2xl border border-gray-800 bg-gray-900 p-8 shadow-xl"
      >

        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-white">
            Create a Post
          </h1>
          <p className="text-sm text-gray-400">
            Share your thoughts with the world.
          </p>
        </div>

        {/* Title */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-200">
            Post Title
          </label>

          <input
            type="text"
            name="title"
            placeholder="Enter title"
            className="w-full rounded-lg border border-gray-700 bg-gray-800 px-4 py-3 text-white placeholder-gray-500 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
          />
        </div>

        {/* Content */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-200">
            Post Content
          </label>

          <textarea
            name="content"
            rows="5"
            placeholder="Write your content here..."
            className="w-full resize-none rounded-lg border border-gray-700 bg-gray-800 px-4 py-3 text-white placeholder-gray-500 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isPending}
          className="w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-500 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isPending ? 'Creating...' : 'Create Post'}
        </button>

        {/* Error Message */}
        {state.error && (
          <p className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400">
            {state.error}
          </p>
        )}

        {/* Success Message */}
        {state.success && (
          <p className="rounded-lg border border-green-500/30 bg-green-500/10 p-3 text-sm text-green-400">
            Post created successfully!
          </p>
        )}

      </form>
    </div>
  )
}