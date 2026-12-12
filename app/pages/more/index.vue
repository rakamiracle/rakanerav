<script setup lang="ts">
definePageMeta({ middleware: () => navigateTo('/more/foto', { redirectCode: 301, replace: true }) })
</script>

<template>
  <NuxtLink to="/more/foto">Foto</NuxtLink>
</template>
