<script setup lang="ts">
const navLinks = [
  { label: 'Works', href: '#' },
  { label: 'About', href: '#' },
]
</script>

<template>
  <header class="header">
    <div class="header__inner">
      <NuxtLink to="/" class="header__logo" aria-label="QTIM home">
        <img src="/logo.svg" alt="QTIM" width="84" height="25">
      </NuxtLink>

      <nav class="header__nav" aria-label="Main navigation">
        <a
          v-for="link in navLinks"
          :key="link.label"
          class="header__nav-link"
          :href="link.href"
        >
          {{ link.label }}
        </a>
        <button type="button" class="header__lang" aria-label="Language">
          <img src="/icons/flag-uk.svg" alt="" width="24" height="24">
        </button>
        <a href="#" class="header__cta">Let's work</a>
      </nav>
    </div>
  </header>
</template>

<style scoped src="./index.scss" lang="scss"></style>