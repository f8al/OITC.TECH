<script setup>
// A quiet "network of people" canvas: drifting nodes that link up when near each other.
import { ref, onMounted, onBeforeUnmount } from 'vue'
const canvas = ref(null)
let raf, nodes = [], w = 0, h = 0, ro
const mouse = { x: -999, y: -999 }

function css(name) { return getComputedStyle(document.documentElement).getPropertyValue(name).trim() }

function resize() {
  const c = canvas.value, dpr = Math.min(window.devicePixelRatio || 1, 2)
  w = c.clientWidth; h = c.clientHeight
  c.width = w * dpr; c.height = h * dpr
  c.getContext('2d').setTransform(dpr, 0, 0, dpr, 0, 0)
  const n = Math.round(Math.min(70, (w * h) / 16000))
  nodes = Array.from({ length: n }, () => ({
    x: Math.random() * w, y: Math.random() * h,
    vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25,
    r: 1.5 + Math.random() * 2, k: Math.floor(Math.random() * 3),
  }))
}

function frame(animate = true) {
  const ctx = canvas.value.getContext('2d')
  const cols = [css('--c1'), css('--c2'), css('--c3')]
  ctx.clearRect(0, 0, w, h)
  const max = 130
  for (const a of nodes) {
    if (animate) {
      a.x += a.vx; a.y += a.vy
      if (a.x < 0 || a.x > w) a.vx *= -1
      if (a.y < 0 || a.y > h) a.vy *= -1
    }
  }
  ctx.lineWidth = 1
  for (let i = 0; i < nodes.length; i++) {
    const a = nodes[i]
    for (let j = i + 1; j < nodes.length; j++) {
      const b = nodes[j], d = Math.hypot(a.x - b.x, a.y - b.y)
      if (d < max) { ctx.globalAlpha = (1 - d / max) * 0.35; ctx.strokeStyle = cols[a.k]; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke() }
    }
    const dm = Math.hypot(a.x - mouse.x, a.y - mouse.y)
    if (dm < 160) { ctx.globalAlpha = (1 - dm / 160) * 0.6; ctx.strokeStyle = cols[a.k]; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke() }
    ctx.globalAlpha = 0.9; ctx.fillStyle = cols[a.k]; ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, 6.283); ctx.fill()
  }
  if (animate) raf = requestAnimationFrame(frame)
}

function onMove(e) { const r = canvas.value.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top }
function onLeave() { mouse.x = mouse.y = -999 }

onMounted(() => {
  resize()
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  reduce ? frame(false) : (raf = requestAnimationFrame(frame))
  ro = new ResizeObserver(() => { resize(); if (reduce) frame(false) }); ro.observe(canvas.value)
  window.addEventListener('pointermove', onMove, { passive: true })
  window.addEventListener('pointerleave', onLeave)
})
onBeforeUnmount(() => { cancelAnimationFrame(raf); ro?.disconnect(); window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerleave', onLeave) })
</script>

<template><canvas ref="canvas" class="net" aria-hidden="true"></canvas></template>
