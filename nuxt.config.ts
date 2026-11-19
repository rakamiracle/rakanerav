export default defineNuxtConfig({
  compatibilityDate: '2026-11-20',
  devtools: { enabled: false },
  telemetry: false,
  nitro: {
    preset: 'static',
    // Let Nuxt's built-in static preview serve .output/public.
    commands: { preview: '' },
  },
  css: ['~/assets/css/style.css', '~/assets/css/folder.css'],
  app: {
    head: {
      title: 'rakanerav — Portofolio Raka Sabri',
      htmlAttrs: { lang: 'id' },
      meta: [
        { name: 'theme-color', content: '#060910' },
        { name: 'description', content: 'Portofolio pribadi Raka Sabri. Ruang untuk proyek dan eksperimen.' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/mark.svg' },
        { rel: 'preload', href: '/fonts/geist-latin.woff2', as: 'font', type: 'font/woff2', crossorigin: 'anonymous' },
      ],
    },
  },
})
