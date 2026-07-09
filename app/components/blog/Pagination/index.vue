<script setup lang="ts">
defineProps<{
  currentPage: number
  totalPages: number
  visiblePages: number[]
}>()

const emit = defineEmits<{
  'update:page': [page: number]
  next: []
}>()
</script>

<template>
  <nav v-if="totalPages > 1" class="pagination" aria-label="Pagination">
    <button type="button" class="pagination__btn"
      v-for="page in visiblePages"
      :key="page"
      :class="{ 'pagination__btn--active': page === currentPage }"
      :aria-current="page === currentPage ? 'page' : undefined"
      @click="emit('update:page', page)"
    >
      {{ page }}
    </button>

    <button type="button" class="pagination__btn pagination__btn--arrow" aria-label="Next page"
      :disabled="currentPage >= totalPages"
      @click="emit('next')"
    >
      <svg width="8" height="14" aria-hidden="true">
        <use href="/sprite.svg#icon-arrow-pagination" />
      </svg>
    </button>
  </nav>
</template>

<style scoped src="./index.scss" lang="scss"></style>