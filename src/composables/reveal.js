// v-reveal: fade/slide an element in when it scrolls into view.
// Content stays visible if IntersectionObserver is missing or motion is reduced.
let io
export const reveal = {
  mounted(el, { value }) {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce || !('IntersectionObserver' in window)) return
    el.classList.add('reveal')
    if (value) el.style.setProperty('--d', `${value}ms`)
    io ||= new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
      }
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' })
    io.observe(el)
  },
}
