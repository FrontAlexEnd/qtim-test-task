import type { Post } from '~/shared/types/post'
import { BLOG } from '~/shared/helpers/constants'

export function usePostsPagination(posts: Ref<Post[]>) {
  const currentPage = ref(1)

  const totalPages = computed(() =>
    Math.max(1, Math.ceil(posts.value.length / BLOG.PAGE_SIZE)),
  )

  const paginatedPosts = computed(() => {
    const start = (currentPage.value - 1) * BLOG.PAGE_SIZE
    return posts.value.slice(start, start + BLOG.PAGE_SIZE)
  })

  const setPage = (page: number) => {
    if (page >= 1 && page <= totalPages.value) {
      currentPage.value = page
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const nextPage = () => setPage(currentPage.value + 1)

  const visiblePages = computed(() => {
    const total = totalPages.value
    const current = currentPage.value
    const maxVisible = 5

    if (total <= maxVisible) {
      return Array.from({ length: total }, (_, i) => i + 1)
    }

    let start = Math.max(1, current - 2)
    const end = Math.min(total, start + maxVisible - 1)

    if (end - start < maxVisible - 1) {
      start = Math.max(1, end - maxVisible + 1)
    }

    return Array.from({ length: end - start + 1 }, (_, i) => start + i)
  })

  return {
    currentPage,
    totalPages,
    paginatedPosts,
    visiblePages,
    setPage,
    nextPage,
  }
}