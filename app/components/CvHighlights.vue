<script setup lang="ts">
const props = defineProps<{ active: boolean }>()

const highlights = [
  { title: 'Pengalaman', text: 'Sebelum bergabung dengan Globerse, saya merancang antarmuka di Urwah Solusi Teknologi dan menjadi programmer di FlashsoftIndonesia.' },
  { title: 'Proyek', text: 'Di Kiosana Web, saya merancang antarmuka dan menulis kode frontend. Untuk situs edukasi, saya memakai Laravel dan Tailwind CSS.' },
  { title: 'Keahlian', text: 'Saya merancang antarmuka di Figma dan membangun aplikasi web dengan Vue.js dan Laravel.' },
]

const languages = [
  { name: 'Russian', flag: 'ru' },
  { name: 'English', flag: 'gb' },
  { name: 'Arabic', flag: 'sa' },
  { name: 'Swahili', flag: 'tz' },
  { name: 'Indonesian', flag: 'id' },
]

const current = ref(0)
const paused = ref(true)
const root = useTemplateRef<HTMLElement>('root')
const visible = ref(false)

function step(direction: number) {
  current.value = (current.value + direction + highlights.length) % highlights.length
}

function browse(direction: number) {
  paused.value = true
  step(direction)
}

onMounted(() => {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
  const syncMotion = () => { paused.value = motion.matches }
  syncMotion()
  motion.addEventListener('change', syncMotion)

  const observer = new IntersectionObserver(([entry]) => {
    visible.value = entry?.isIntersecting ?? false
  })
  if (root.value) observer.observe(root.value)

  watchEffect((onCleanup) => {
    if (!props.active || paused.value || !visible.value) return
    const timer = window.setInterval(() => {
      if (!document.hidden) step(1)
    }, 8000)
    onCleanup(() => window.clearInterval(timer))
  })

  onBeforeUnmount(() => {
    observer.disconnect()
    motion.removeEventListener('change', syncMotion)
  })
})
</script>

<template>
  <section ref="root" class="cv-details" aria-label="Cuplikan CV">
    <div class="slides" :aria-live="paused ? 'polite' : 'off'" aria-atomic="true">
      <div v-for="(item, index) in highlights" :key="item.title" class="slide" :aria-hidden="index !== current">
        <h4>{{ item.title }}</h4>
        <p>{{ item.text }}</p>
      </div>
    </div>
    <div class="controls">
      <button type="button" aria-label="Cuplikan sebelumnya" title="Cuplikan sebelumnya" @click="browse(-1)">
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m12 5-5 5 5 5" /></svg>
      </button>
      <button type="button" :aria-label="paused ? 'Putar cuplikan' : 'Jeda cuplikan'"
        :title="paused ? 'Putar cuplikan' : 'Jeda cuplikan'" @click="paused = !paused">
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <path v-if="paused" d="m7 4 8 6-8 6z" fill="currentColor" stroke="none" />
          <path v-else d="M7 5v10m6-10v10" stroke-width="2.5" />
        </svg>
      </button>
      <button type="button" aria-label="Cuplikan berikutnya" title="Cuplikan berikutnya" @click="browse(1)">
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m8 5 5 5-5 5" /></svg>
      </button>
    </div>
    <a class="project-link" href="/cv-raka-sabri.pdf" download="CV Raka Sabri.pdf">Unduh CV (PDF)</a>
    <p class="language-note" :class="{ 'has-sheen': active && visible }" lang="en">I’m learning Russian, Arabic, and Swahili while localizing Globerse.</p>
    <ul class="language-list" role="list" lang="en" aria-label="Languages supported by Globerse">
      <li v-for="language in languages" :key="language.name">
        <img :src="`/images/flags/${language.flag}.png`" alt="" width="36" height="24">
        <span>{{ language.name }}</span>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.cv-details { position: relative; min-width: 0; padding-top: .7rem; }
.slides { display: grid; grid-template-columns: minmax(0, 1fr); }
.slide { grid-area: 1 / 1; min-width: 0; }
.slide[aria-hidden="true"] { visibility: hidden; }
.slide h4 { display: flex; align-items: center; min-height: 2.25rem; margin: 0; padding-right: 6.25rem; font-weight: 550; font-size: .94rem; }
.cv-details .slide p { margin-top: .25rem; }
.language-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(3.75rem, 1fr));
  max-width: 23rem;
  gap: .75rem .375rem;
  margin: .85rem 0 0;
  padding: 0;
  list-style: none;
}
.language-list li { display: grid; justify-items: center; gap: .3rem; font-size: .75rem; line-height: 1.4; }
.language-list img { display: block; object-fit: contain; }
.controls { position: absolute; top: .7rem; right: 0; display: flex; }
.controls button {
  display: grid;
  place-items: center;
  width: 2rem;
  height: 2.25rem;
  border: 0;
  border-radius: .35rem;
  background: transparent;
  color: var(--muted);
  cursor: pointer;
}
.controls button:hover { background: var(--line); color: var(--text); }
.controls button:focus-visible { outline: 2px solid var(--cyan); }
.controls svg { width: 1rem; height: 1rem; fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }
@media (prefers-reduced-motion: no-preference) {
  .slide[aria-hidden="false"] { animation: cv-arrive .38s ease-out; }
}
@media screen and (prefers-reduced-motion: no-preference) and (forced-colors: none) {
  @supports (background-clip: text) or (-webkit-background-clip: text) {
    .language-note.has-sheen {
      color: transparent;
      background-color: #9dadbb;
      background-image: linear-gradient(105deg,
        transparent 5%, #91d7e5 30%, #fff 43% 57%, #b3e8ee 70%, transparent 95%);
      background-size: 52% 100%;
      background-repeat: no-repeat;
      -webkit-background-clip: text;
      background-clip: text;
      animation: cv-text-sheen 3.4s linear infinite;
    }
  }
}
@keyframes cv-text-sheen {
  from { background-position: -110% 0; }
  70%, to { background-position: 210% 0; }
}
@keyframes cv-arrive {
  0% { opacity: 0; transform: translateY(.35rem); }
  75% { opacity: 1; transform: translateY(-1px); }
  100% { transform: translateY(0); }
}
</style>
