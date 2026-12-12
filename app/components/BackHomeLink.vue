<script setup lang="ts">
withDefaults(defineProps<{ to?: string }>(), { to: '/' })
</script>

<template>
  <NuxtLink class="back-home" :to="to" lang="en">
    <svg width="8" height="12" viewBox="0 0 10 16" fill="none" aria-hidden="true" focusable="false">
      <path d="M7.5 2.5 2 8l5.5 5.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
    <slot>Home</slot>
  </NuxtLink>
</template>

<style scoped>
.back-home {
  display: inline-flex;
  align-items: center;
  gap: .25rem;
  min-height: 44px;
  padding-inline: .5rem;
  margin-inline-start: -.5rem;
  border-radius: .5rem;
  color: var(--muted);
  font-size: .8125rem;
  font-weight: 400;
  line-height: 1.2;
}
.back-home:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 2px;
}
@media (hover: hover) {
  .back-home:hover { color: var(--text); }
}
</style>
