<script setup>
import { computed } from 'vue'
import EventCard from '../components/EventCard.vue'
import { events, sponsors2025 } from '../data/events.js'

// An event is "past" once its 5:00 pm end time has passed (local time).
const now = Date.now()
const withState = computed(() => {
  const list = events.map((e) => ({ e, past: new Date(`${e.date}T17:00:00`).getTime() < now }))
  const nextIdx = list.findIndex((x) => !x.past)
  return list.map((x, i) => ({ ...x.e, state: x.past ? 'past' : i === nextIdx ? 'next' : 'upcoming' }))
})
const upcoming = computed(() => withState.value.filter((e) => e.state !== 'past'))
const past = computed(() => withState.value.filter((e) => e.state === 'past'))

const why = [
  { t: 'Grow Your Network', i: 'M16 11a4 4 0 1 0-8 0 4 4 0 0 0 8 0zM4 21a8 8 0 0 1 16 0' },
  { t: 'Meet Other IT Leaders', i: 'M12 3l2.600 5.600 6.100.700-4.500 4.200 1.200 6L12 16.500 6.600 19.500l1.200-6L3.300 9.300l6.100-.7z' },
  { t: 'Learn About Emerging Tech', i: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.500c.700.700 1 1.500 1 2.500h6c0-1 .300-1.800 1-2.500A6 6 0 0 0 12 3z' },
  { t: 'Enjoy Refreshments', i: 'M5 4h14l-1.500 14a2 2 0 0 1-2 1.800h-7a2 2 0 0 1-2-1.800zM6 9h12' },
]
</script>

<template>
  <div>
    <header class="page-head wrap" v-reveal><h1>Events</h1></header>

    <section class="wrap events-list" aria-label="OITC Connect events">
      <EventCard v-for="e in upcoming" :key="e.date" :event="e" :state="e.state" />
      <p v-if="!upcoming.length" class="muted note">No more events are scheduled for this year, check back soon. Past events are listed below.</p>
      <template v-if="past.length">
        <h2 class="subhead mono">Past events</h2>
        <EventCard v-for="e in past" :key="e.date" :event="e" state="past" />
      </template>
    </section>

    <section class="section wrap">
      <h2 class="section-title" v-reveal>Why Attend OITC Connect?</h2>
      <div class="why-copy" v-reveal>
        <p>The Omaha IT Council (OITC) group is here to provide laid-back opportunities for IT leaders in the Omaha area to network, build relationships, create partnerships, and grow.</p>
        <p>OITC is an open group with no membership fee (insert cheering).</p>
        <p>Everyone in the tech space is welcome end-users, vendors, integrators, consultants, corporate, and the list goes on.</p>
      </div>
      <div class="grid-4">
        <div v-for="(w, i) in why" :key="w.t" class="card why" v-reveal="i * 70">
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path :d="w.i" /></svg>
          <h3>{{ w.t }}</h3>
        </div>
      </div>
    </section>

    <section class="section wrap">
      <h2 class="section-title" v-reveal>2025 Sponsors</h2>
      <p class="center muted" v-reveal>Thank you to our 2025 sponsors. We appreciate your continued support of OITC and our mission.</p>
      <ul class="logo-grid" v-reveal>
        <li v-for="s in sponsors2025" :key="s.name" class="logo-tile"><img :src="s.logo" :alt="s.name" loading="lazy" /></li>
      </ul>
    </section>
  </div>
</template>
