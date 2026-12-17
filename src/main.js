import { createApp } from 'vue'
import { createRouter, createWebHashHistory } from 'vue-router'
import '@fontsource-variable/inter'
import '@fontsource-variable/jetbrains-mono'
import './style.css'
import App from './App.vue'
import { reveal } from './composables/reveal.js'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'home', component: () => import('./views/HomeView.vue'), meta: { title: 'Home' } },
    { path: '/events', name: 'events', component: () => import('./views/EventsView.vue'), meta: { title: 'Events' } },
    { path: '/sponsorship', name: 'sponsorship', component: () => import('./views/SponsorshipView.vue'), meta: { title: 'Sponsorship' } },
    { path: '/contact', name: 'contact', component: () => import('./views/ContactView.vue'), meta: { title: 'Contact' } },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior: (to, from, saved) => saved || { top: 0 },
})

router.afterEach((to) => {
  document.title = to.name === 'home' ? 'OITC | Connect | Learn | Grow' : `${to.meta.title} | OITC`
})

createApp(App).use(router).directive('reveal', reveal).mount('#app')
