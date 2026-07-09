export default defineNuxtConfig({
  future: { compatibilityVersion: 4 },
  compatibilityDate: '2025-01-01',
  modules: ['@nuxt/ui', 'nuxt-auth-utils'],
  css: ['~/assets/css/main.css'],
  vite: {
    optimizeDeps: {
      include: ['echarts', 'vue-echarts'],
    },
  },
})