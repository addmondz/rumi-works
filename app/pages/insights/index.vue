<script setup lang="ts">
usePageSeo({
  title: 'Insights for a better business website | Rumi Works',
  description: 'Practical notes to help SMEs plan a website, understand project costs, and make clearer digital decisions.',
  breadcrumbs: [{ name: 'Insights', path: '/insights' }]
})
</script>

<template>
  <div>
    <section class="page-hero container">
      <p class="eyebrow">Notes & insights</p>
      <h1 class="display-title">A little clarity<br><span class="text-green">goes a long way.</span></h1>
      <p class="lead">Practical notes on planning, budgeting, and making technology useful for your business.</p>
    </section>
    <section class="section container">
      <article class="callout insight-feature">
        <div><p class="eyebrow">Planning guide · 6 minute read</p><h2>A practical website<br>budget for your business.</h2><p>Look beyond the build price. Understand pages, content, hosting, renewals, and the features that change the scope.</p></div>
        <NuxtLink class="button button-dark" to="/insights/website-cost-malaysia">Read the guide <span aria-hidden="true">↗</span></NuxtLink>
      </article>
    </section>
    <SiteCta />
  </div>
</template>
