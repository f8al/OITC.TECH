import { ref } from 'vue'

const theme = ref(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark')

export function useTheme() {
  function toggle() {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = theme.value
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme.value === 'dark' ? '#0a0e1a' : '#f6f7fb')
    try { localStorage.setItem('oitc-theme', theme.value) } catch (e) {}
  }
  return { theme, toggle }
}
