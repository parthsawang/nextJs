'use server';

export async function createPost(prevState, formData) {
  const title = formData.get('title');
  const content = formData.get('content');

  if (!title || !content) {
    return {
      message: 'All fields are required',
    };
  }

  return {
    message: 'Post created successfully!',
  };
}