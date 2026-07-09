import type { Post } from '~/shared/types/post'
import postsMock from '~/shared/data/posts.mock.json'
import { simulateClientNetworkDelay } from '~/components/blog/api/simulateClientNetworkDelay'

export async function getPostById(id: string): Promise<Post> {
  await simulateClientNetworkDelay()

  const post = postsMock.find(item => item.id === id)

  if (!post) {
    throw createError({ statusCode: 404, statusMessage: 'Post not found' })
  }

  return post
}