// Case studies and Insights articles shared by the Nuxt pages and scripts/prepare-seo.mjs.
//
// IMPORTANT: never invent client names, results, metrics or quotes.
// Entries with `placeholder: true` render with `noindex, follow` and are left
// out of sitemap.xml. Replace a placeholder with real, client-approved content
// and set `placeholder: false` to publish it (it then joins the sitemap).

/** @type {import('./registry.mjs').CaseStudy[]} */
export const caseStudies = [
  {
    slug: 'example-case-study',
    placeholder: true,
    title: '[Placeholder] Case study title',
    description: '[Placeholder] One-sentence project summary. Replace with a real, client-approved case study before publishing.',
    client: '[Client name: add only with written client approval]',
    industry: '[Industry]',
    service: { name: 'Custom software', to: '/custom-software' },
    challenge: '[Placeholder] The client situation and the problem to solve.',
    solution: '[Placeholder] What was built: scope, key features and how it was rolled out.',
    results: ['[Placeholder] Only real, verifiable outcomes the client has approved for publication.']
  }
]

/** @type {import('./registry.mjs').InsightArticle[]} */
export const insightArticles = [
  {
    slug: 'article-template',
    placeholder: true,
    title: '[Placeholder] Article title',
    description: '[Placeholder] One-sentence summary for search results, 155 characters or fewer.',
    category: '[Category]',
    readingTime: '[N] minute read',
    relatedService: { name: 'Website development', to: '/website-development' },
    sections: [
      { heading: '[Placeholder] First section heading', paragraphs: ['[Placeholder] Body copy. Each section renders as an H2 followed by its paragraphs.'] }
    ]
  }
]

export const publishedCaseStudies = caseStudies.filter(item => !item.placeholder)
export const publishedInsightArticles = insightArticles.filter(item => !item.placeholder)

/** Routes to add to sitemap.xml: only published entries (and the case-study index once one exists). */
export function publishedContentRoutes() {
  return [
    ...(publishedCaseStudies.length ? ['/case-studies'] : []),
    ...publishedCaseStudies.map(item => `/case-studies/${item.slug}`),
    ...publishedInsightArticles.map(item => `/insights/${item.slug}`)
  ]
}

/** Every scaffold route, published or not, for prerendering. */
export const contentPrerenderRoutes = ['/case-studies', ...caseStudies.map(item => `/case-studies/${item.slug}`), ...insightArticles.map(item => `/insights/${item.slug}`)]
