<script setup lang="ts">
import { getPostById } from '~/components/blog/api/getPostById'

const route = useRoute()
const postId = computed(() => route.params.id as string)

const { data: post, pending, error } = useLazyAsyncData(
  () => `post-${postId.value}`,
  () => getPostById(postId.value),
  { watch: [postId] },
)

watch(error, (err) => {
  if (err) {
    throw createError({ statusCode: 404, statusMessage: 'Article not found' })
  }
}, { immediate: true })
</script>

<template>
  <BlogArticleDetailSkeleton 
    v-if="pending" 
  />
  <BlogArticleDetail 
    v-else-if="post" 
    :post="post" 
  />
</template>