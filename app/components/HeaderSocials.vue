<script setup lang="ts">
const profiles = [
  { icon: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/rakasabri' },
  { icon: 'upwork', label: 'Upwork' },
  { icon: 'company', label: 'Globerse' },
  { icon: 'instagram', label: 'Instagram' },
  { icon: 'github', label: 'GitHub', url: 'https://github.com/rakasabri' },
  { icon: 'apple', label: 'Apple' },
]
</script>

<template>
  <ul class="social-icons" aria-label="Profil dan tempat kerja" role="list">
    <li v-for="profile in profiles" :key="profile.icon">
      <component
        :is="profile.url ? 'a' : 'span'"
        :href="profile.url"
        :role="profile.url ? undefined : 'img'"
        :aria-label="profile.label"
        :title="profile.label"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
          <use :href="`/social-icons.svg#${profile.icon}`" />
        </svg>
      </component>
    </li>
  </ul>
</template>
