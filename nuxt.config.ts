export default defineNuxtConfig({
  compatibilityDate: '2026-11-20',
  devtools: { enabled: false },
  telemetry: false,
  experimental: { viewTransition: true },
  nitro: {
    preset: 'static',
    // Let Nuxt's built-in static preview serve .output/public.
    commands: { preview: '' },
  },
  css: ['~/assets/css/style.css', '~/assets/css/folder.css'],
  app: {
    viewTransition: false,
    head: {
      title: 'rakanerav — Portofolio Rakaaa',
      htmlAttrs: { lang: 'id' },
      meta: [
        { name: 'theme-color', content: '#060910' },
        { name: 'description', content: 'Portofolio pribadi Rakaaa. Ruang untuk proyek dan eksperimen.' },
      ],
      link: [
        { rel: 'icon', type: 'image/png', sizes: '64x64', href: '/rakaaa-icon.png?v=2' },
        { rel: 'preload', href: '/fonts/geist-latin.woff2', as: 'font', type: 'font/woff2', crossorigin: 'anonymous' },
      ],
    },
  },
})
