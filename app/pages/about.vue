<script setup lang="ts">
usePageSeo({
  title: 'About the approach | Rumi Works',
  description: 'Rumi Works brings a practical, thoughtful approach to websites and custom software for businesses in Kuala Lumpur and Selangor.',
  breadcrumbs: [{ name: 'About', path: '/about' }]
})
</script>

<template>
  <div>
    <section class="page-hero container">
      <p class="eyebrow">About Rumi Works</p>
      <h1 class="display-title">Good work.<br>Clear thinking.<br><span class="text-green">Less complication.</span></h1>
      <p class="lead">Websites and software should make running a business easier. That is the idea behind Rumi Works.</p>
    </section>
    <section class="section container">
      <div class="two-col">
        <div><p class="section-kicker">Made for real business needs</p><h2>Technology with<br>a practical purpose.</h2></div>
        <div class="prose"><p>For a business in Kuala Lumpur or Selangor, the next useful digital step might be a clear website, a better enquiry flow, or an internal tool that replaces repetitive work.</p><p>The approach is the same: understand the problem, agree what matters, and build something that earns its place in your day.</p><p>No unnecessary complexity. No promises about results that a website alone cannot control. Just a considered scope and a clear path from idea to handover.</p></div>
      </div>
    </section>
    <section class="section container">
      <div class="section-heading"><p class="section-kicker">How the work should feel</p><h2>Simple principles.<br>Better decisions.</h2></div>
      <div class="three-col">
        <article class="info-card"><span class="card-number">01</span><h3>Clarity before code</h3><p>Understand the audience, the job to be done, and what success should look like before choosing the technology.</p></article>
        <article class="info-card"><span class="card-number">02</span><h3>Care in the details</h3><p>Readable content, useful mobile layouts, accessible interactions, and a next step that makes sense.</p></article>
        <article class="info-card"><span class="card-number">03</span><h3>Honest expectations</h3><p>Explicit inclusions, visible ongoing costs, and a shared understanding of what is—and is not—in the project.</p></article>
      </div>
    </section>
    <section class="section container">
      <div class="callout"><div><p class="section-kicker">Explore the approach</p><h2>Ideas made tangible.</h2><p>The work gallery contains clearly labelled concept demos, not client commissions or claims of delivered results.</p></div><NuxtLink class="button button-dark" to="/work">Explore concept work <span aria-hidden="true">↗</span></NuxtLink></div>
    </section>
    <SiteCta />
  </div>
</template>
