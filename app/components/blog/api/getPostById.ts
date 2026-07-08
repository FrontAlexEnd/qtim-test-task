import type { Post } from '~/shared/types/post'
import postsMock from '~/shared/data/posts.mock.json'

export async function getPostById(id: string): Promise<Post> {
  const post = postsMock.find(item => item.id === id)

  if (!post) {
    throw createError({ statusCode: 404, statusMessage: 'Post not found' })
  }

  return post
}