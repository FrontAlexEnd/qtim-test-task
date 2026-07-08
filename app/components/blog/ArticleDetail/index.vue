<script setup lang="ts">
import type { Post } from '~/shared/types/post'
import { useImageFallback } from '~/components/blog/composables/useImageFallback'

const props = defineProps<{
  post: Post
}>()

const { src, onError } = useImageFallback(() => props.post.image)
</script>

<template>
  <article class="article-detail">
    <h1 class="article-detail__title">
      {{ post.title }}
    </h1>

    <div class="article-detail__image-wrap">
      <img
        class="article-detail__image"
        :src="src"
        :alt="post.title"
        @error="onError"
      >
    </div>

    <div class="article-detail__content">
      <span class="article-detail__label">About</span>
      <p class="article-detail__description">
        {{ post.description }}
      </p>
    </div>
  </article>
</template>

<style scoped src="./index.scss" lang="scss"></style>