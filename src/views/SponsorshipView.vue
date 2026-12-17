<script setup>
import { OITC_EMAIL } from '../data/events.js'

const perks = [
  { title: 'Speak', img: 'img/sponsorship/1.png', text: 'Sponsors are encouraged to speak at their sponsored event. No selling but instead spark a discussion about a new and emerging technology, industry trend, or industry insight.' },
  { title: 'Content Share', img: 'img/sponsorship/2.png', text: 'Provide OITC with two articles, posts, images, or branded items that we can share with the OITC Linkedin group page. Our audience responds well to valuable content.' },
  { title: 'Engagement', img: 'img/sponsorship/3.png', text: 'The sponsor’s company info and name will be communicated to the OITC member base through the invitation process as well as on the OITC website.' },
]
const faqs = [
  { q: 'How much does the average sponsorship cost?', a: 'Sponsors are asked to cover the cost of beverages at the event. Some sponsors like to provide apps or hors d’oeuvres, but it is not required. The average cost of the bar bill is $300-$400 (about $10/guest)' },
  { q: 'What part of the event does the sponsor have to coordinate?', a: 'We ask sponsors to select the location to host the event. The sponsor should also contact the location and confirm that they are ok with us hosting our event there. After that, just communicate the location to the OITC team and that’s it!' },
  { q: 'What locations work best for the events?', a: 'We try to have our events all around Omaha but we see the highest attendance with events in midtown to West Omaha. Bars, breweries, wine bars, bars and grills, any location goes!' },
  { q: 'How many people attend each event?', a: 'On average, we have 40-50 people at each event.' },
  { q: 'As a vendor, am I required to be a sponsor?', a: 'Yes, we do require that vendors sponsor at least one event per year.' },
  { q: 'If I\'m an end-user, do I need to sponsor an event?', a: 'No! As an end-user you can attend every OITC event at no charge with no requirements of sponsorship.' },
]
const tips = [
  'Bring some company signage and swag',
  'Keep your presentation short and valuable!',
  'Engage the audience/attendees during your presentation.',
  'No PowerPoints – as much as everyone loves PowerPoints, we have found speaking opportunities have been more successful without them.',
]
</script>

<template>
  <div>
    <header class="page-head wrap" v-reveal>
      <h1>Sponsorship</h1>
      <p class="lead">Getting engaged with OITC is simple and requires very little effort on the sponsor’s end. With such a small investment by your company, you can gain valuable reach and engagement from new IT leaders.</p>
    </header>

    <section class="wrap grid-3">
      <article v-for="(p, i) in perks" :key="p.title" class="card perk" v-reveal="i * 90">
        <img :src="p.img" alt="" loading="lazy" />
        <div class="perk-body"><h3>{{ p.title }}</h3><p>{{ p.text }}</p></div>
      </article>
    </section>

    <section class="section wrap narrow">
      <h2 class="section-title" v-reveal>Frequently Asked Questions</h2>
      <div class="faq" v-reveal>
        <details v-for="f in faqs" :key="f.q" class="faq-item">
          <summary>{{ f.q }}</summary>
          <p>{{ f.a }}</p>
        </details>
      </div>
    </section>

    <section class="section wrap narrow">
      <h2 class="section-title" v-reveal>Tips for a Successful Event</h2>
      <ol class="tips" v-reveal>
        <li v-for="t in tips" :key="t">{{ t }}</li>
      </ol>
    </section>

    <section class="section wrap">
      <div class="cta card" v-reveal>
        <h2>Ready to Sponsor the Next OITC Event?</h2>
        <p class="lead-sm">Contact Us Today!</p>
        <a class="btn btn-primary" :href="`mailto:${OITC_EMAIL}`">Email Us</a>
      </div>
    </section>
  </div>
</template>
