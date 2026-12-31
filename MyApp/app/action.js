'use server'

export async function createPost(prevState, formData) {
  const title = formData.get('title')
  const content = formData.get('content')

  if (!title || !content) {
    return {
      error: 'All fields are required',
      success: false
    }
  }

  try {
    // Your post creation logic goes here

    return {
      error: null,
      success: true
    }
  } catch (error) {
    return {
      error: 'Something went wrong while creating the post',
      success: false
    }
  }
}