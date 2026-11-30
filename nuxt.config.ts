import { contentPrerenderRoutes } from './content/registry.mjs'

const rawSiteUrl = process.env.NUXT_PUBLIC_SITE_URL?.trim() || ''
let siteUrl = ''
try {
  const parsed = new URL(rawSiteUrl)
  if (parsed.protocol === 'https:' && !['localhost', '127.0.0.1'].includes(parsed.hostname) && !parsed.username && !parsed.password) siteUrl = parsed.origin
} catch { /* An unset site URL is an intentionally non-indexable preview. */ }
const indexable = process.env.NUXT_PUBLIC_SITE_MODE === 'production' && Boolean(siteUrl)

export default defineNuxtConfig({
  compatibilityDate: '2026-10-01',
  devtools: { enabled: false },
  // Only the shared stylesheet is global. Route-specific CSS (showcase, demos,
  // generator) is imported by the page/component that uses it, so other pages
  // don't download ~70 KB of render-blocking CSS they never use.
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      htmlAttrs: { lang: 'en-MY' },
      title: 'Rumi Works — Websites & custom software',
      meta: [
        { name: 'theme-color', content: '#f5f4ec' },
        { name: 'robots', content: indexable ? 'index, follow' : 'noindex, nofollow' }
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }]
    }
  },
  runtimeConfig: {
    public: {
      siteUrl,
      indexable,
      whatsapp: process.env.NUXT_PUBLIC_WHATSAPP || '',
      contactEmail: process.env.NUXT_PUBLIC_CONTACT_EMAIL || '',
      // GA4 Measurement ID. Defaults to the Rumi GA4 property; set NUXT_PUBLIC_GA_MEASUREMENT_ID= (empty) to disable.
      gaMeasurementId: process.env.NUXT_PUBLIC_GA_MEASUREMENT_ID ?? 'G-1J3FT8P1QL'
    }
  },
  nitro: {
    prerender: {
      crawlLinks: true,
      failOnError: true,
      routes: ['/', '/create-website', '/website-development', '/custom-software', '/packages', '/work', '/about', '/contact', '/insights', '/insights/website-cost-malaysia', '/privacy', '/showcase', '/demos/launch', '/demos/business', '/demos/business/about', '/demos/business/services', '/demos/business/work', '/demos/business/contact', '/demos/growth', '/demos/growth/about', '/demos/growth/services', '/demos/growth/work', '/demos/growth/contact', '/demos/growth/insights', '/demos/growth/insights/a-better-workplace-brief', '/demos/growth/studio', ...contentPrerenderRoutes]
    }
  },
  typescript: { strict: true }
})
