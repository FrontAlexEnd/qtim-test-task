import type { Post } from '~/shared/types/post'
import postsMock from '~/shared/data/posts.mock.json'

const delayMs = 400

/* имитация задержки сети для скелетона */
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

export async function getPosts(): Promise<Post[]> {
  if (import.meta.client) {
    await delay(delayMs)
  }

  return postsMock
}