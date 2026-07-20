<template>
  <button
    class="theme-button"
    type="button"
    @click="toggleTheme"
  >
    <!-- Dark mode active: show sun (click → go light) -->
    <svg
      v-if="theme === 'dark'"
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      class="theme-icon"
    >
      <circle cx="10" cy="10" r="4" stroke-width="1.5"/>
      <path d="M10 1.5V3.5M10 16.5V18.5M18.5 10H16.5M3.5 10H1.5M15.66 4.34L14.24 5.76M5.76 14.24L4.34 15.66M15.66 15.66L14.24 14.24M5.76 5.76L4.34 4.34" stroke-width="1.5" stroke-linecap="round"/>
    </svg>
    <!-- Light mode active: show moon (click → go dark) -->
    <svg
      v-else
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      class="theme-icon"
    >
      <path d="M17 11.5A7 7 0 1 1 8.5 3 5.5 5.5 0 0 0 17 11.5Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
    <span class="theme-label">{{ theme === 'dark' ? 'Dark' : 'Light' }}</span>
  </button>
</template>

<script setup>
import { useTheme } from '../composables/useTheme'

const { theme, toggleTheme } = useTheme()
</script>

<style scoped>
.theme-button {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 0.875rem;
  width: 100%;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  cursor: pointer;
  transition: all var(--transition);
  font-family: inherit;
  font-size: 0.875rem;
  color: var(--color-text-secondary);
}

.theme-button:hover {
  background: var(--color-bg);
  border-color: var(--color-border-strong);
}

.theme-icon {
  color: var(--color-text-muted);
  flex-shrink: 0;
}

.theme-label {
  font-weight: 500;
  flex: 1;
  text-align: left;
}

/* Collapsed sidebar icon rail: show icon only */
@media (max-width: 1024px) {
  .theme-button {
    justify-content: center;
    padding: 0.5rem;
  }

  .theme-label {
    display: none;
  }
}
</style>
