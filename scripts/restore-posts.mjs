import { writeFileSync } from 'node:fs'

const url = 'https://6082e3545dbd2c001757abf5.mockapi.io/qtim-test-work/posts/'

const response = await fetch(url)

if (!response.ok) {
  throw new Error(`mockapi error: ${response.status}`)
}

const posts = await response.json()

writeFileSync('app/shared/data/posts.mock.json', `${JSON.stringify(posts, null, 2)}\n`)

const extraCount = posts.filter(post =>
  post.query || post.operationName || post.refreshToken,
).length

console.log(`saved ${posts.length} posts, extra fields in ${extraCount} items`)
