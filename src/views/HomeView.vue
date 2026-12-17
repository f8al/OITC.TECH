<script setup>
import NetworkBackground from '../components/NetworkBackground.vue'
import { OITC_EMAIL } from '../data/events.js'

const mattImg = 'img/home/Matt-Rau-Circle.png'
const pillars = [
  { title: 'Connect', img: 'img/home/Connect_Home-Page.png', k: 1, text: 'Relationships are the key to success. At OITC, we believe that the right opportunities can spark a new long-lasting connection. Are you ready to grow your network?' },
  { title: 'Learn', img: 'img/home/Learn_Home-Page.png', k: 2, text: 'At our laid back events, we not only build relationships and network but we have emerging tech conversations with the sponsoring vendor. No sales pitches here! Just a lively discussion about the industry.' },
  { title: 'Grow', img: 'img/home/Grow_Home-Page.png', k: 3, text: 'Growth is paramount to success. If we\'re not moving and evolving, we\'re stagnant. By attending our events you can learn from other IT leaders, discuss challenges, and gain new resources!' },
]
</script>

<template>
  <div>
    <section class="hero">
      <NetworkBackground />
      <div class="wrap hero-inner">
        <p class="eyebrow mono">Omaha IT Council</p>
        <h1 class="hero-title">OITC</h1>
        <p class="hero-tag">
          <span class="g1">Connect</span><span class="sep">|</span><span class="g2">Learn</span><span class="sep">|</span><span class="g3">Grow</span>
        </p>
        <RouterLink to="/events" class="btn btn-primary">View Events <span aria-hidden="true">→</span></RouterLink>
      </div>
      <div class="scroll-cue" aria-hidden="true"></div>
    </section>

    <section class="section wrap">
      <h2 class="section-title" v-reveal>What We Do</h2>
      <div class="grid-3">
        <article v-for="(p, i) in pillars" :key="p.title" class="card pillar" :class="`k${p.k}`" v-reveal="i * 90">
          <div class="pillar-img"><img :src="p.img" alt="" loading="lazy" /><span class="pillar-num mono">0{{ i + 1 }}</span></div>
          <h3>{{ p.title }}</h3>
          <p>{{ p.text }}</p>
        </article>
      </div>
    </section>

    <section class="section wrap">
      <figure class="quote card" v-reveal>
        <svg class="quote-mark" viewBox="0 0 48 48" width="48" height="48" aria-hidden="true"><path fill="currentColor" d="M10 28c0-8 4-14 12-16l1 3c-4 2-6 5-6 8h5v10H10zm18 0c0-8 4-14 12-16l1 3c-4 2-6 5-6 8h5v10H28z" /></svg>
        <blockquote>“OITC was created to build the IT community and foster strong relationships in the Omaha area."</blockquote>
        <figcaption>
          <img :src="mattImg" alt="Matt Rau" width="56" height="56" loading="lazy" />
          <span>Matt Rau, Co-Founder, OITC</span>
        </figcaption>
      </figure>
    </section>

    <section class="section wrap about">
      <div class="about-text" v-reveal>
        <p class="eyebrow mono">About Us</p>
        <h2 class="section-title left">Calling Omaha IT Leaders!</h2>
        <p>The Omaha IT Council (OITC) group is here to provide laid-back opportunities for IT leaders in the Omaha area to network, build relationships, create partnerships, and grow.</p>
        <p>OITC is an open group with no membership fee (insert cheering). We rely on our vendors within the group to sponsor each event.</p>
        <p>Everyone in the tech space is welcome end-users, vendors, integrators, consultants, corporate, and the list goes on. We just ask if you have something to sell (vendors we’re looking at you) that you sponsor one event a year. Learn more on our <RouterLink to="/sponsorship">sponsorship page</RouterLink>.</p>
        <p>Check out our Events page to mark your calendar and attend an upcoming event!</p>
        <RouterLink to="/events" class="btn btn-primary">View Events <span aria-hidden="true">→</span></RouterLink>
      </div>
      <div class="about-img" v-reveal="120"><img src="img/home/Omaha_Home-Page.png" alt="" loading="lazy" /></div>
    </section>

    <section class="section wrap">
      <div class="cta card" v-reveal>
        <h2>Questions?</h2>
        <a class="btn btn-primary" :href="`mailto:${OITC_EMAIL}`">Let's Talk</a>
      </div>
    </section>
  </div>
</template>
