<script setup lang="ts">
import { caseStudies, publishedCaseStudies } from '~~/content/registry.mjs'
// Stays noindex and out of sitemap.xml until a real, client-approved case study is published.
usePageSeo({
  title: 'Case studies | Rumi Works',
  description: 'Websites and custom software projects delivered by Rumi Works for businesses in Kuala Lumpur and Selangor.',
  breadcrumbs: [{ name: 'Case studies', path: '/case-studies' }],
  noindex: publishedCaseStudies.length === 0
})
</script>

<template>
  <div>
    <section class="page-hero container">
      <p class="eyebrow">Case studies</p>
      <h1 class="display-title">Real projects.<br><span class="text-green">Coming soon.</span></h1>
      <p class="lead">Client-approved case studies will be published here. Until then, see our clearly labelled <NuxtLink class="text-link" to="/work">concept work</NuxtLink>.</p>
    </section>
    <section class="section container" aria-labelledby="case-study-list-title">
      <h2 id="case-study-list-title" class="sr-only">All case studies</h2>
      <ul class="related-links">
        <li v-for="study in caseStudies" :key="study.slug">
          <NuxtLink class="text-link" :to="`/case-studies/${study.slug}`">{{ study.title }}<template v-if="study.placeholder"> (placeholder, not published)</template> <span aria-hidden="true">↗</span></NuxtLink>
        </li>
      </ul>
    </section>
    <SiteCta />
  </div>
</template>
