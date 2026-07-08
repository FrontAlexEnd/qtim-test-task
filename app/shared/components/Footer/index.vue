<script setup lang="ts">
import { CONTACT, LEGAL_LINKS, SOCIAL_LINKS } from '~/shared/helpers/constants'
</script>

<template>
  <footer class="footer">
    <div class="footer__inner">
      <div class="footer__cta-block">
        <span class="footer__label">Is there a project?</span>
        <h2 class="footer__heading">
          Let's
          <span class="footer__underline">work</span>
          <span class="footer__underline">together</span>
        </h2>
      </div>

      <div class="footer__contacts">
        <div class="footer__contact-group">
          <span class="footer__contact-label">For all questions</span>
          <a :href="`tel:${CONTACT.phone.replace(/[^+\d]/g, '')}`" class="footer__contact-value">
            {{ CONTACT.phone }}
          </a>
          <a :href="`mailto:${CONTACT.email}`" class="footer__contact-value">
            {{ CONTACT.email }}
          </a>
        </div>

        <div
          v-for="office in CONTACT.offices"
          :key="office.label"
          class="footer__contact-group"
        >
          <span class="footer__contact-label">{{ office.label }}</span>
          <p class="footer__contact-value footer__contact-value--address">
            {{ office.address }}
          </p>
          <button type="button" class="footer__location-btn" aria-label="Show on map">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M2 10L12 2M12 2H5M12 2V9" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </div>

    <div class="footer__bottom">
      <div class="footer__links">
        <a
          v-for="link in SOCIAL_LINKS"
          :key="link.label"
          :href="link.href"
          class="footer__link"
        >
          {{ link.label }}
        </a>
      </div>

      <button type="button" class="footer__go-btn">
        Go
      </button>

      <div class="footer__links footer__links--right">
        <a
          v-for="link in LEGAL_LINKS"
          :key="link.label"
          :href="link.href"
          class="footer__link"
        >
          {{ link.label }}
        </a>
      </div>
    </div>
  </footer>
</template>

<style scoped src="./index.scss" lang="scss"></style>