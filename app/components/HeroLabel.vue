<script setup lang="ts">
const props = defineProps<{ night: boolean }>()

const basmalah = 'بِسْمِ اللَّهِ'
const routeLabel = computed(() => props.night ? 'Night ride' : 'Morning ride')
const labels = computed(() => [
  basmalah, 'Jakarta · UTC+7', routeLabel.value, '$ whoami', '~/rakaaa', 'raka.log',
  'From my desk', 'Code, kopi & notes', 'Currently ngulik', 'Between builds',
  'R / S', 'Design ↔ Code', 'rakanerav.my.id',
])
const index = ref(0)
const label = computed(() => labels.value[index.value])

function advance() {
  index.value = (index.value + 1) % labels.value.length
}

watch(routeLabel, () => { index.value = labels.value.indexOf(routeLabel.value) })

onMounted(() => {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
  const reduceMotion = ref(motion.matches)
  const syncPreference = () => { reduceMotion.value = motion.matches }
  motion.addEventListener('change', syncPreference)

  const stop = watch([label, reduceMotion], (_, __, onCleanup) => {
    if (reduceMotion.value) return
    const timer = window.setTimeout(advance, 4000)
    onCleanup(() => window.clearTimeout(timer))
  }, { immediate: true })

  onBeforeUnmount(() => {
    stop()
    motion.removeEventListener('change', syncPreference)
  })
})
</script>

<template>
  <div class="hero-label mono" lang="en">
    <button class="label-next" type="button" title="Show next label" @click="advance">
      <span :key="label" class="label-text" :lang="label === basmalah ? 'ar' : undefined"
        :dir="label === basmalah ? 'rtl' : undefined">
        <template v-if="label === 'Jakarta · UTC+7'">Jakarta <span class="label-muted">· UTC+7</span></template>
        <template v-else-if="label === '$ whoami'"><span class="label-prompt">$</span> whoami</template>
        <template v-else-if="label === '~/rakaaa'">
          <svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true">
            <defs><linearGradient id="hero-folder-satin" x2=".85" y2="1">
              <stop stop-color="var(--cta-metal-sheen)"/><stop offset="1" stop-color="var(--cta-metal-edge)"/>
            </linearGradient></defs>
            <path fill="var(--cta-metal-edge)" d="M2 6.5A2.5 2.5 0 0 1 4.5 4H9l2.5 2.5h8A2.5 2.5 0 0 1 22 9v7.5H2z"/>
            <rect x="2" y="8" width="20" height="12" rx="2.5" fill="url(#hero-folder-satin)"/>
          </svg>
          {{ label }}
        </template>
        <template v-else>{{ label }}</template>
      </span>
    </button>
  </div>
</template>

<style scoped>
.hero-label {
  display: flex;
  align-items: center;
  min-width: 0;
  font-size: .8125rem;
  line-height: 1.4;
}
.hero-label button {
  min-height: 2rem;
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;
}
.label-next { min-width: 0; width: 20ch; text-align: start; overflow-wrap: anywhere; }
.label-text { display: inline-block; }
.label-text:lang(ar) {
  font-family: "Geeza Pro", "Noto Naskh Arabic", serif;
  font-size: 1.125rem;
  line-height: 1.6;
}
.label-text svg { vertical-align: -.22em; }
.label-muted { color: var(--muted); }
.label-prompt { color: var(--cta-metal-sheen); }
.hero-label button:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }
@media (prefers-reduced-motion: no-preference) {
  .label-text { animation: label-arrive .32s ease-out; }
}
@keyframes label-arrive {
  0% { opacity: 0; transform: translateY(.35em); }
  70% { opacity: 1; transform: translateY(-.09em); }
  100% { transform: translateY(0); }
}
</style>
