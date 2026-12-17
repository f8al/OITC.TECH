<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import ThemeToggle from './ThemeToggle.vue'
import SocialLinks from './SocialLinks.vue'
import Logo from './Logo.vue'

const links = [
  { to: '/', label: 'Home' },
  { to: '/events', label: 'Events' },
  { to: '/sponsorship', label: 'Sponsorship' },
  { to: '/contact', label: 'Contact' },
]
const open = ref(false)
const scrolled = ref(false)
const route = useRoute()
watch(() => route.fullPath, () => (open.value = false))
const onScroll = () => (scrolled.value = window.scrollY > 8)
onMounted(() => { onScroll(); window.addEventListener('scroll', onScroll, { passive: true }) })
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <header class="nav" :class="{ scrolled, open }">
    <div class="wrap nav-inner">
      <RouterLink to="/" class="brand" aria-label="OITC home"><Logo /><span>OITC</span></RouterLink>
      <nav id="primary-nav" class="nav-links" aria-label="Primary">
        <RouterLink v-for="l in links" :key="l.to" :to="l.to" class="nav-link">{{ l.label }}</RouterLink>
      </nav>
      <div class="nav-actions">
        <SocialLinks class="hide-sm" />
        <ThemeToggle />
        <button class="icon-btn burger" type="button" :aria-expanded="open" aria-controls="primary-nav" aria-label="Menu" @click="open = !open">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
            <path v-if="!open" d="M4 7h16M4 12h16M4 17h16" /><path v-else d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
    </div>
  </header>
</template>
