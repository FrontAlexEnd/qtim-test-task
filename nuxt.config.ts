export default defineNuxtConfig({
  components: [
    {
      path: '~/shared/components',
      prefix: 'Shared'
    },
    '~/components'
  ],
  css: [
    './shared/assets/styles/style.scss'
  ],

  /* автоимпорты: */
  imports: {
    /* директории с логикой .ts */
    dirs: [
      './shared/helpers/**',
      './shared/composables/**',
      './shared/stores/**',
      './shared/types/',
    ]
  },
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `
          @use "~/shared/assets/styles/global/_constants.scss" as *;
          @use "~/shared/assets/styles/global/_mixins.scss" as *;
        `
        }
      }
    },
    /* постоянное отслеживание изменений и обновление */
    server: {
      watch: {
        usePolling: true,
        interval: 100
      }
    }
  },

  future: {
    compatibilityVersion: 4,
  },
  modules: [
    '@pinia/nuxt',
    '@vueuse/nuxt'
  ],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
})
