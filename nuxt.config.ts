import { readdirSync } from 'node:fs'
import tailwindcss from '@tailwindcss/vite'

// Lightbox images are rendered client-side, so prerender their IPX variant explicitly.
const lightboxRoutes = readdirSync('public/images/events')
  .filter(f => /\.(jpe?g|png|webp)$/i.test(f))
  .map(f => `/_ipx/f_webp&q_80&s_1200x1500/images/events/${f}`)

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  modules: ['@nuxt/content', '@nuxt/image', '@vee-validate/nuxt', '@formkit/auto-animate/nuxt'],
  css: ['~/assets/css/main.css'],
  vite: { plugins: [tailwindcss()] },
  app: {
    baseURL: '/',
    pageTransition: { name: 'blur', mode: 'out-in' },
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Public Interface',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Public Interface Society — artists showing work for public and civic life.' },
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    },
  },
  image: { quality: 80 },
  nitro: {
    preset: 'github-pages',
    prerender: { crawlLinks: true, routes: ['/', ...lightboxRoutes] },
  },
})
