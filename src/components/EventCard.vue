<script setup>
import { computed } from 'vue'
import { OITC_EMAIL } from '../data/events.js'

const props = defineProps({ event: Object, state: String }) // state: past | next | upcoming
const e = props.event
const d = new Date(`${e.date}T12:00:00`)
const dateText = d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })
const dayNum = d.getDate()
const mon = d.toLocaleDateString('en-US', { month: 'short' })
const sponsorLine = e.sponsor ? `sponsored by ${e.sponsor}.` : 'sponsored by TBD.'
const cta = computed(() => e.sponsor
  ? { label: 'Contact Sponsor', href: `mailto:${e.email || OITC_EMAIL}` }
  : { label: 'Sponsor This Event', to: '/sponsorship' })
</script>

<template>
  <article class="card event" :class="[state]" v-reveal>
    <div class="date-chip" aria-hidden="true"><span class="m">{{ mon }}</span><span class="n">{{ dayNum }}</span></div>
    <div class="event-body">
      <div class="event-head">
        <h3>{{ e.month }} OITC Connect</h3>
        <span v-if="state === 'next'" class="pill pill-accent">Next up</span>
        <span v-else-if="state === 'past'" class="pill">Past</span>
      </div>
      <p>Join us for the {{ e.month }} OITC Connect Event {{ sponsorLine }}</p>
      <dl class="meta">
        <div><dt>Date</dt><dd>{{ dateText }}</dd></div>
        <div><dt>Time</dt><dd>3:30 pm – 5:00 pm</dd></div>
        <div><dt>Location</dt><dd>{{ e.location }}</dd></div>
        <div v-if="e.sponsor"><dt>Sponsor Website</dt><dd><a v-if="e.site" :href="e.site" target="_blank" rel="noopener">{{ e.siteLabel }}</a></dd></div>
        <div v-if="e.sponsor"><dt>Sponsor Contact</dt><dd>{{ e.contact }}</dd></div>
      </dl>
      <p class="tagline">IT leaders join us to connect, learn, and grow!</p>
      <div class="event-foot">
        <RouterLink v-if="cta.to" :to="cta.to" class="btn btn-ghost">{{ cta.label }}</RouterLink>
        <a v-else :href="cta.href" class="btn btn-ghost">{{ cta.label }}</a>
      </div>
    </div>
    <div v-if="e.logo" class="logo-tile event-logo"><img :src="e.logo" :alt="`${e.sponsor} logo`" loading="lazy" /></div>
  </article>
</template>
