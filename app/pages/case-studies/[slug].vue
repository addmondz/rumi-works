<script setup lang="ts">
import { caseStudies } from '~~/content/registry.mjs'
const route = useRoute()
const study = caseStudies.find(item => item.slug === route.params.slug)
if (!study) throw createError({ statusCode: 404, statusMessage: 'Case study not found', fatal: true })
usePageSeo({
  title: `${study.title} | Rumi Works`,
  description: study.description,
  breadcrumbs: [{ name: 'Case studies', path: '/case-studies' }, { name: study.title, path: `/case-studies/${study.slug}` }],
  noindex: study.placeholder
})
</script>

<template>
  <article v-if="study">
    <section class="page-hero container article-hero">
      <NuxtLink class="text-link" to="/case-studies"><span aria-hidden="true">←</span> All case studies</NuxtLink>
      <p v-if="study.placeholder" class="small-note"><strong>Placeholder template.</strong> Not a real project; this page is not indexed.</p>
      <p class="eyebrow">{{ study.industry }}</p>
      <h1 class="display-title">{{ study.title }}</h1>
      <p class="lead">{{ study.description }}</p>
    </section>
    <div class="container article-body">
      <h2>Client</h2><p>{{ study.client }}</p>
      <h2>The challenge</h2><p>{{ study.challenge }}</p>
      <h2>What we built</h2><p>{{ study.solution }}</p>
      <h2>Results</h2>
      <ul class="check-list"><li v-for="result in study.results" :key="result">{{ result }}</li></ul>
      <figure v-if="study.quote"><blockquote>“{{ study.quote.text }}”</blockquote><figcaption>{{ study.quote.author }}, {{ study.quote.role }}</figcaption></figure>
      <h2>Related service</h2>
      <p><NuxtLink class="text-link" :to="study.service.to">{{ study.service.name }} <span aria-hidden="true">↗</span></NuxtLink></p>
    </div>
    <SiteCta />
  </article>
</template>
