<script setup lang="ts">
import { getJakartaPrayerState } from '~/utils/prayerTimes'

const state = shallowRef<ReturnType<typeof getJakartaPrayerState>>()
const widget = useTemplateRef<HTMLParagraphElement>('widget')
const showReminder = ref(false)
const showCountdown = ref(false)
const minutesLeft = ref(0)
const countdown = computed(() => {
  const minutes = minutesLeft.value
  if (minutes < 60) return `In ${minutes} minute${minutes === 1 ? '' : 's'}`
  const hours = Math.floor(minutes / 60)
  const remainder = minutes % 60
  return remainder ? `In ${hours}h ${remainder}m` : `In ${hours} hour${hours === 1 ? '' : 's'}`
})
const captionDuration = 8_000
const minute = 60_000
let rotationStart = 0
const jakartaClock = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Jakarta',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
})
let timer: number | undefined

function inlineVisible() {
  const box = widget.value?.getBoundingClientRect()
  const top = document.querySelector('.topbar')?.getBoundingClientRect().bottom ?? 0
  return box && box.bottom > Math.max(0, top) && box.top < window.innerHeight
}

function dismissVisibleReminder() {
  if (showReminder.value && inlineVisible()) showReminder.value = false
}

function syncPrayer() {
  window.clearTimeout(timer)
  if (document.hidden) {
    showReminder.value = false
    rotationStart = 0
    return
  }

  const now = new Date()
  const current = getJakartaPrayerState(now)
  const startsAt = current.prayer.startsAt.getTime()
  const changedPrayer = startsAt !== state.value?.prayer.startsAt.getTime()
  if (!current.isDue) showReminder.value = false
  else if (!state.value?.isDue || changedPrayer) {
    showReminder.value = !inlineVisible()
  }
  state.value = current

  const timestamp = now.getTime()
  let delay = current.nextChangeAt.getTime() - timestamp
  showCountdown.value = false
  if (!current.isDue) {
    if (changedPrayer || !rotationStart || timestamp < rotationStart) rotationStart = timestamp
    const elapsed = timestamp - rotationStart
    showCountdown.value = Math.floor(elapsed / captionDuration) % 2 === 1
    minutesLeft.value = Math.ceil(delay / minute)
    delay = Math.min(captionDuration - elapsed % captionDuration, delay % minute || minute)
  }
  timer = window.setTimeout(syncPrayer, Math.max(1, delay))
}

onMounted(() => {
  syncPrayer()
  document.addEventListener('visibilitychange', syncPrayer)
  window.addEventListener('pageshow', syncPrayer)
  window.addEventListener('focus', syncPrayer)
  window.addEventListener('scroll', dismissVisibleReminder, { passive: true })
  window.addEventListener('resize', dismissVisibleReminder)
})

onBeforeUnmount(() => {
  window.clearTimeout(timer)
  document.removeEventListener('visibilitychange', syncPrayer)
  window.removeEventListener('pageshow', syncPrayer)
  window.removeEventListener('focus', syncPrayer)
  window.removeEventListener('scroll', dismissVisibleReminder)
  window.removeEventListener('resize', dismissVisibleReminder)
})
</script>

<template>
  <p ref="widget" class="next-prayer" :class="{ 'prayer-due': state?.isDue }" lang="en"
    title="Prayer times in Jakarta (UTC+7)">
    <span class="prayer-caption">
      <span :aria-hidden="showCountdown">{{ state?.isDue ? `Time for ${state.prayer.name}` : 'Next prayer · Jakarta' }}</span>
      <span v-if="state && !state.isDue" :aria-hidden="!showCountdown">{{ countdown }}</span>
    </span>
    <span class="prayer-detail" role="status" aria-atomic="true">
      <template v-if="state">
        <span class="sr-only">{{ state.isDue ? 'Time for' : 'Next prayer in Jakarta,' }}</span>
        <strong>{{ state.prayer.name }}</strong>
        <time :datetime="state.prayer.startsAt.toISOString()">{{ jakartaClock.format(state.prayer.startsAt) }} UTC+7</time>
      </template>
      <span v-else aria-hidden="true">—</span>
    </span>
    <Teleport v-if="showReminder && state" to="body">
      <span class="prayer-reminder" lang="en" aria-hidden="true">It’s time for <strong>{{ state.prayer.name }}</strong> in Jakarta.</span>
    </Teleport>
  </p>
</template>

<style scoped>
.next-prayer {
  display: grid;
  align-content: center;
  gap: .12rem;
  min-height: 2.2rem;
  margin: 0;
  color: inherit;
  white-space: nowrap;
}
.prayer-caption {
  display: grid;
  color: var(--muted);
  font-size: .6875rem;
  line-height: 1.25;
}
.prayer-caption > span { grid-area: 1 / 1; }
.prayer-caption > [aria-hidden="true"] { opacity: 0; }
@media (prefers-reduced-motion: no-preference) {
  .prayer-caption > span { transition: opacity .2s ease; }
}
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
.prayer-detail {
  display: flex;
  align-items: baseline;
  gap: .4rem;
  font-size: .8125rem;
  line-height: 1.3;
}
.prayer-detail strong { font-weight: 560; }
.prayer-detail time { color: var(--muted); font: .6875rem/1.3 var(--mono); }
.prayer-due .prayer-caption { color: var(--cyan); font-weight: 600; }
.prayer-reminder {
  position: fixed;
  z-index: 2;
  top: calc(var(--header-height) + .65rem);
  left: 50%;
  transform: translateX(-50%);
  width: max-content;
  max-width: calc(100% - 2rem);
  padding: .65rem 1rem;
  border: 1px solid #425a56;
  border-radius: .7rem;
  background: #162626;
  color: #e7f3ef;
  font-size: .875rem;
  text-align: center;
  pointer-events: none;
}
</style>
