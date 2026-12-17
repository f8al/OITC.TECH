<script setup>
import SocialLinks from './SocialLinks.vue'
import Logo from './Logo.vue'
</script>

<template>
  <footer class="footer">
    <div class="wrap footer-inner">
      <div class="brand"><Logo /><span>OITC</span></div>
      <nav class="footer-links" aria-label="Footer">
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/events">Events</RouterLink>
        <RouterLink to="/sponsorship">Sponsorship</RouterLink>
        <RouterLink to="/contact">Contact</RouterLink>
      </nav>
      <SocialLinks />
    </div>
    <p class="wrap copy">© {{ new Date().getFullYear() }} OITC Website | Powered by OITC Website</p>
  </footer>
</template>
