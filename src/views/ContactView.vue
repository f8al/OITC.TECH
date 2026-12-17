<script setup>
const people = [
  { name: 'Matt Rau', role: 'Co-Founder', img: 'img/people/matt-rau.jpeg' },
  { name: 'Luke Miller', role: 'Member Relations', img: 'img/people/luke-miller.jpeg' },
  { name: 'Sonia Hugnou', role: 'Sponsor Liason & Marketing', img: 'img/people/sonia-hugnou.png' },
]
const emails = [
  { who: 'Matt Rau, Co-Founder', addr: 'mrau@fnts.com' },
  { who: 'Luke Miller, Member Relations', addr: 'lmiller@dptgroup.com' },
  { who: 'Sonia Hugnou, Sponsors Liason', addr: 'shugnou@ptisolutions.com' },
]
</script>

<template>
  <div>
    <header class="page-head wrap" v-reveal><h1>Contact us</h1></header>

    <section class="wrap narrow">
      <div class="card contact-card" v-reveal>
        <p class="eyebrow mono">You can find us at</p>
        <h2 class="mono-h">EMAIL</h2>
        <p>Contact an amazing member of our group to learn more about OITC and how you can get involved!</p>
        <ul class="email-list">
          <li v-for="m in emails" :key="m.addr"><span>{{ m.who }}:</span> <a :href="`mailto:${m.addr}`">{{ m.addr }}</a></li>
        </ul>
      </div>
    </section>

    <section class="section wrap">
      <h2 class="section-title" v-reveal>We are IT enthusiasts who love working together</h2>
      <div class="grid-3 people">
        <figure v-for="(p, i) in people" :key="p.name" class="card person" v-reveal="i * 90">
          <img :src="p.img" :alt="p.name" loading="lazy" />
          <figcaption><strong>{{ p.name }}</strong><span>{{ p.role }}</span></figcaption>
        </figure>
      </div>
    </section>
  </div>
</template>
