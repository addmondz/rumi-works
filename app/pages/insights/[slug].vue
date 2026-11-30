<script setup lang="ts">
// Template for future Insights articles (data in content/registry.mjs).
// The existing hand-written article lives in website-cost-malaysia.vue.
import { insightArticles } from '~~/content/registry.mjs'
const route = useRoute()
const article = insightArticles.find(item => item.slug === route.params.slug)
if (!article) throw createError({ statusCode: 404, statusMessage: 'Article not found', fatal: true })
usePageSeo({
  title: `${article.title} | Rumi Works`,
  description: article.description,
  breadcrumbs: [{ name: 'Insights', path: '/insights' }, { name: article.title, path: `/insights/${article.slug}` }],
  noindex: article.placeholder,
  jsonLd: siteUrl => article.placeholder ? [] : [{ '@type': 'Article', headline: article.title, description: article.description, url: absoluteUrl(siteUrl, `/insights/${article.slug}`), author: { '@type': 'Organization', name: SITE_NAME }, publisher: { '@type': 'Organization', name: SITE_NAME } }]
})
</script>

<template>
  <article v-if="article">
    <section class="page-hero container article-hero">
      <NuxtLink class="text-link" to="/insights"><span aria-hidden="true">←</span> All insights</NuxtLink>
      <p v-if="article.placeholder" class="small-note"><strong>Placeholder template.</strong> Not a published article; this page is not indexed.</p>
      <p class="eyebrow">{{ article.category }} · {{ article.readingTime }}</p>
      <h1 class="display-title">{{ article.title }}</h1>
      <p class="lead">{{ article.description }}</p>
    </section>
    <div class="container article-body">
      <section v-for="section in article.sections" :key="section.heading">
        <h2>{{ section.heading }}</h2>
        <p v-for="paragraph in section.paragraphs" :key="paragraph">{{ paragraph }}</p>
      </section>
      <p v-if="article.relatedService"><NuxtLink class="text-link" :to="article.relatedService.to">{{ article.relatedService.name }} <span aria-hidden="true">↗</span></NuxtLink></p>
    </div>
    <SiteCta />
  </article>
</template>
