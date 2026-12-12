<script setup lang="ts">
useSeoMeta({
  title: 'Favorit Raka — rakanerav',
  description: 'Kopi dan kegiatan favorit Raka Sabri.',
})

const favorites = [
  { label: 'Kopi', value: 'Fore Coffee' },
  { label: 'Kegiatan', value: 'Ngulik ide lewat kode' },
]
</script>

<template>
  <MorePage title="Favorit">
    <dl class="favorites">
      <div v-for="item in favorites" :key="item.label">
        <dt>{{ item.label }}</dt>
        <dd>{{ item.value }}</dd>
      </div>
    </dl>
  </MorePage>
</template>

<style scoped>
.favorites { max-width: 32rem; margin: 0; }
.favorites div { display: grid; grid-template-columns: 5.5rem 1fr; align-items: baseline; gap: .75rem; border-top: 1px solid var(--line); padding-block: 1rem; }
.favorites dt { color: var(--muted); font-size: .82rem; }
.favorites dd { margin: 0; }
</style>
