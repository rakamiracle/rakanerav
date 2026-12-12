<script setup lang="ts">
defineProps<{ title: string }>()
</script>

<template>
  <article class="more-page" aria-labelledby="more-title">
    <BackHomeLink />
    <h1 id="more-title">{{ title }}</h1>
    <slot />
  </article>
</template>

<style scoped>
.more-page {
  max-width: 65rem;
  min-height: 65vh;
  margin-inline: auto;
  padding: clamp(1.5rem, 3.2vw, 3.4rem) clamp(1.15rem, 4.5vw, 5rem) clamp(3rem, 7vw, 6rem);
}
h1 { margin: clamp(1.75rem, 4.5vw, 4rem) 0 clamp(1.5rem, 4vw, 3rem); padding: 0; font-size: clamp(2.55rem, 6vw, 5.5rem); }
</style>
