<script setup lang="ts">
type HeaderIcon = { icon: string; label: string; url?: string }
const groups: { label: string; items: HeaderIcon[] }[] = [
  {
    label: 'Globerse dan Apple',
    items: [
      { icon: 'company', label: 'Globerse', url: 'https://globerse.org' },
      { icon: 'apple', label: 'Apple' },
    ],
  },
  {
    label: 'Profil sosial',
    items: [
      { icon: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/rakasabri' },
      { icon: 'github', label: 'GitHub', url: 'https://github.com/rakamiracle' },
      { icon: 'instagram', label: 'Instagram' },
    ],
  },
  {
    label: 'Kontak',
    items: [
      { icon: 'telegram', label: 'Telegram' },
      { icon: 'email', label: 'Email' },
    ],
  },
]
</script>

<template>
  <div class="social-icons">
    <ul v-for="group in groups" :key="group.label" :aria-label="group.label" role="list">
      <li v-for="profile in group.items" :key="profile.icon">
        <component
          :is="profile.url ? 'a' : 'span'"
          :href="profile.url"
          :role="profile.url ? undefined : 'img'"
          :aria-label="profile.label"
          :title="profile.label"
          :class="{ 'company-badge': profile.icon === 'company', 'apple-badge': profile.icon === 'apple' }"
        >
          <span v-if="profile.icon === 'company'" class="company-logo" aria-hidden="true">
            <img src="/images/Globerse-Vertical.png" alt="">
          </span>
          <svg v-else width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
            <use :href="`/social-icons.svg#${profile.icon}`" />
          </svg>
          <span v-if="profile.icon === 'company'" aria-hidden="true">Globerse</span>
        </component>
      </li>
    </ul>
  </div>
</template>
