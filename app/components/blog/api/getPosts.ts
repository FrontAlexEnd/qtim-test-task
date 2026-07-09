import type { Post } from '~/shared/types/post'
import postsMock from '~/shared/data/posts.mock.json'
import { simulateClientNetworkDelay } from '~/components/blog/api/simulateClientNetworkDelay'

export async function getPosts(): Promise<Post[]> {
  await simulateClientNetworkDelay()
  return postsMock
}