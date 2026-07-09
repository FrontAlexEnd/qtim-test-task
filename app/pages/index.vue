<script setup lang="ts">
import { getPosts } from '~/components/blog/api/getPosts'
import { BLOG } from '~/shared/helpers/constants'
import { usePostsPagination } from '~/components/blog/composables/usePostsPagination'

const { data: posts, pending } = useLazyAsyncData('posts', () => getPosts(), {
  default: () => [],
})

const postsRef = computed(() => posts.value ?? [])
const { currentPage, 
        totalPages, 
        paginatedPosts, 
        visiblePages, 
        setPage, 
        nextPage 
} = usePostsPagination(postsRef)
</script>

<template>
  <section class="articles-page">
    <h1 class="articles-page__title">
      Articles
    </h1>

    <div class="articles-page__list">
      <template v-if="pending">
        <BlogArticleCardSkeleton
          v-for="n in BLOG.PAGE_SIZE"
          :key="n"
        />
      </template>

      <template v-else>
        <BlogArticleCard
          v-for="post in paginatedPosts"
          :key="post.id"
          :post="post"
        />
      </template>
    </div>

    <BlogPagination
      v-if="!pending"
      :current-page="currentPage"
      :total-pages="totalPages"
      :visible-pages="visiblePages"
      @update:page="setPage"
      @next="nextPage"
    />
  </section>
</template>

<style scoped lang="scss">
.articles-page {
  padding: 127px 0 140px;

  @include vp-767 {
    padding: 40px 0 60px;
  }

  &__title {
    margin: 0 0 78px;
    font-weight: 500;
    font-size: 70px;
    line-height: 64px;
    letter-spacing: -1px;

    @include vp-767 {
      font-size: 50px;
      line-height: 40px;
      margin-bottom: 32px;
    }
  }

  &__list {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 60px 33px;

    @media (max-width: 1000px) {
      grid-template-columns: repeat(3, 1fr);
    }

    @media (max-width: 700px) {
      grid-template-columns: repeat(2, 1fr);
    }

    @media (max-width: 440px) {
      grid-template-columns: 1fr;
    }
  }
}
</style>