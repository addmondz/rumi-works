import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { routes } from '../scripts/seo-config.mjs'
import { caseStudies, insightArticles, publishedContentRoutes } from '../content/registry.mjs'

const built = existsSync('.output/public/index.html')
const page = route => readFileSync(`.output/public${route === '/' ? '/' : route + '/'}index.html`, 'utf8')
const decode = value => value.replace(/&amp;/g, '&').replace(/&#39;|&#x27;/g, "'").replace(/&quot;/g, '"')

test('every sitemap route has a title <= 60 and a description <= 155 characters, plus OG/Twitter tags', { skip: !built }, () => {
  for (const route of routes) {
    const html = page(route)
    const title = decode(html.match(/<title>([^<]*)<\/title>/)[1])
    const description = decode(html.match(/<meta name="description" content="([^"]*)"/)[1])
    assert.ok(title.length <= 60, `${route} title is ${title.length} characters`)
    assert.ok(description.length <= 155, `${route} description is ${description.length} characters`)
    assert.match(html, /property="og:title"/, route)
    assert.match(html, /property="og:description"/, route)
    assert.match(html, /name="twitter:title"/, route)
  }
})

test('placeholder case studies and articles are noindex and never in the sitemap', { skip: !built }, () => {
  const placeholders = [...caseStudies.filter(item => item.placeholder).map(item => `/case-studies/${item.slug}`), ...insightArticles.filter(item => item.placeholder).map(item => `/insights/${item.slug}`)]
  assert.ok(placeholders.length > 0)
  for (const route of placeholders) {
    const robots = [...page(route).matchAll(/name="robots" content="([^"]*)"/g)].map(match => match[1])
    assert.deepEqual(robots, ['noindex, follow'], route)
    assert.ok(!publishedContentRoutes().includes(route), route)
  }
})

test('GA4 is configured once and never duplicated', { skip: !built }, () => {
  for (const route of routes) {
    const html = page(route)
    assert.equal((html.match(/googletagmanager\.com\/gtag\/js\?id=G-1J3FT8P1QL/g) || []).length, 1, route)
    assert.equal((html.match(/gtag\('config'/g) || []).length, 1, route)
  }
})
