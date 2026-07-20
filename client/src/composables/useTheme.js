import { ref } from 'vue'

// Module-level singleton (same pattern as useFilters.js) so the theme is shared
// across every component and there is a single source of truth.
const STORAGE_KEY = 'inv-theme'
const theme = ref('light') // 'light' | 'dark'

// Resolve the initial theme: stored preference wins, otherwise fall back to the
// OS setting. Guarded for SSR / non-browser contexts.
const resolveInitialTheme = () => {
  if (typeof window === 'undefined') return 'light'
  const stored = window.localStorage.getItem(STORAGE_KEY)
  if (stored === 'light' || stored === 'dark') return stored
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
  return prefersDark ? 'dark' : 'light'
}

// Reflect the current theme onto <html data-theme="…">, which the token layer
// (tokens.css) keys off of.
const applyTheme = (value) => {
  if (typeof document === 'undefined') return
  document.documentElement.setAttribute('data-theme', value)
}

export function useTheme() {
  const setTheme = (value) => {
    theme.value = value === 'dark' ? 'dark' : 'light'
    applyTheme(theme.value)
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, theme.value)
    }
  }

  const toggleTheme = () => {
    setTheme(theme.value === 'dark' ? 'light' : 'dark')
  }

  // Call once at app startup to sync ref + <html> before first paint.
  const initTheme = () => {
    setTheme(resolveInitialTheme())
  }

  return {
    theme,
    setTheme,
    toggleTheme,
    initTheme
  }
}
