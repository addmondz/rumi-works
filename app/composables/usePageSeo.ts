/**
 * Per-route SEO for prerendered pages: title, description, Open Graph and
 * Twitter tags, plus JSON-LD (BreadcrumbList and any page-specific nodes).
 *
 * Canonical and og:url are set once in app.vue from NUXT_PUBLIC_SITE_URL.
 * Like the canonical, JSON-LD is only emitted when a real site URL is
 * configured, so the default preview build never invents an origin.
 *
 * `noindex: true` (placeholder pages) overrides the site-wide robots tag from
 * app.vue; head deduplication keeps a single robots tag (same pattern as
 * create-website.vue).
 *
 * Keep titles <= 60 characters and descriptions <= 155 (checked by tests).
 */
export type Crumb = { name: string; path: string }
export type Faq = { q: string; a: string }

export const SITE_NAME = 'Rumi Works'

export function absoluteUrl(siteUrl: string, path: string) {
  return `${siteUrl}${path === '/' ? '/' : path.replace(/\/$/, '')}`
}

export function breadcrumbNode(siteUrl: string, crumbs: Crumb[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({ '@type': 'ListItem', position: index + 1, name: crumb.name, item: absoluteUrl(siteUrl, crumb.path) }))
  }
}

/** FAQPage node. Only use on pages that render these exact FAQs visibly. */
export function faqNode(faqs: Faq[]) {
  return { '@type': 'FAQPage', mainEntity: faqs.map(faq => ({ '@type': 'Question', name: faq.q, acceptedAnswer: { '@type': 'Answer', text: faq.a } })) }
}

export function serviceNode(siteUrl: string, input: { name: string; description: string; path: string; serviceType: string }) {
  return {
    '@type': 'Service',
    name: input.name,
    serviceType: input.serviceType,
    description: input.description,
    url: absoluteUrl(siteUrl, input.path),
    provider: { '@type': 'Organization', name: SITE_NAME, url: absoluteUrl(siteUrl, '/') },
    areaServed: [{ '@type': 'City', name: 'Kuala Lumpur' }, { '@type': 'State', name: 'Selangor' }]
  }
}

/**
 * Organization/LocalBusiness for the homepage, limited to details shown on the
 * site: name, service area (Kuala Lumpur & Selangor) and, only when configured,
 * the public email and WhatsApp number.
 * TODO(owner): add address (PostalAddress, addressCountry "MY"), opening hours,
 * logo and sameAs (real social profiles) once they are confirmed and shown on the site.
 */
export function organizationNode(siteUrl: string, publicConfig: { contactEmail?: unknown; whatsapp?: unknown }) {
  const email = String(publicConfig.contactEmail || '')
  const whatsapp = String(publicConfig.whatsapp || '')
  return {
    '@type': ['Organization', 'LocalBusiness'],
    name: SITE_NAME,
    url: absoluteUrl(siteUrl, '/'),
    description: 'Websites and custom software for businesses in Kuala Lumpur and Selangor.',
    areaServed: [{ '@type': 'City', name: 'Kuala Lumpur' }, { '@type': 'State', name: 'Selangor' }, { '@type': 'Country', name: 'Malaysia' }],
    knowsAbout: ['Website development', 'Custom software development'],
    ...(email ? { email } : {}),
    ...(/^\d{8,15}$/.test(whatsapp) ? { telephone: `+${whatsapp}` } : {})
  }
}

type PageSeoInput = {
  title: string
  description: string
  /** Breadcrumb trail after Home; omit on the homepage. */
  breadcrumbs?: Crumb[]
  /** Extra JSON-LD nodes; receives the configured site URL. */
  jsonLd?: (siteUrl: string) => Record<string, unknown>[]
  noindex?: boolean
}

export function usePageSeo(input: PageSeoInput) {
  const config = useRuntimeConfig()
  const siteUrl = config.public.siteUrl as string
  useSeoMeta({
    title: input.title,
    description: input.description,
    ogTitle: input.title,
    ogDescription: input.description,
    twitterTitle: input.title,
    twitterDescription: input.description,
    ...(input.noindex ? { robots: 'noindex, follow' } : {})
  })
  if (!siteUrl) return
  const graph: Record<string, unknown>[] = []
  if (input.breadcrumbs?.length) graph.push(breadcrumbNode(siteUrl, [{ name: 'Home', path: '/' }, ...input.breadcrumbs]))
  if (input.jsonLd) graph.push(...input.jsonLd(siteUrl))
  if (graph.length) useHead({ script: [{ key: 'page-jsonld', type: 'application/ld+json', innerHTML: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }) }] })
}
