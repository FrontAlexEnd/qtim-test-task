<script setup lang="ts">
import { useImageFallback } from '~/components/blog/composables/useImageFallback'

const props = defineProps<{
  post: Post
}>()

/* браузер, если не получает src (404, битый URL, таймаут) - запускает onError */
const { src, onError } = useImageFallback(() => props.post.image)
</script>

<template>
  <article class="article-card">
    <NuxtLink :to="`/article/${post.id}`" class="article-card__link">
      <div class="article-card__content">
        <div class="article-card__image-wrap">
          <img
            class="article-card__image"
            :src="src"
            :alt="post.title"
            @error="onError"
          >
        </div>
        <p class="article-card__preview">
          {{ post.preview }}
        </p>
      </div>
      <span class="article-card__read-more">Read more</span>
    </NuxtLink>
  </article>
</template>

<style scoped src="./index.scss" lang="scss"></style>
