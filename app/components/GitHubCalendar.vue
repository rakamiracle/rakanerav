<script setup lang="ts">
type Calendar = { startDate: string; endDate: string; levels: string }
const props = defineProps<{ calendar: Calendar }>()
const synced = useState<{ calendar: Calendar; checkedAt: number } | null>('github-calendar-rakamiracle', () => null)
const calendar = computed(() => synced.value?.calendar ?? props.calendar)
const refreshInterval = 15 * 60_000
const source = 'https://github-contributions-api.jogruber.de/v4/rakamiracle?y=last'
const checkTime = new Intl.DateTimeFormat('id-ID', { timeZone: 'Asia/Jakarta', hour: '2-digit', minute: '2-digit' })
let timer: number | undefined
let request: AbortController | undefined
let lastAttempt = 0

function readCalendar(data: unknown): Calendar {
  if (!data || typeof data !== 'object' || !('contributions' in data) || !Array.isArray(data.contributions)) {
    throw new Error('Missing contribution calendar')
  }
  const days = data.contributions
  if (days.length < 365 || days.length > 372) throw new Error('Incomplete contribution calendar')
  const first = Date.parse(`${days[0]?.date}T00:00:00Z`)
  const levels = days.map((day, index) => {
    const date = new Date(first + index * 86_400_000).toISOString().slice(0, 10)
    if (day?.date !== date || !Number.isInteger(day.level) || day.level < 0 || day.level > 4) {
      throw new Error('Invalid contribution day')
    }
    return day.level
  }).join('')
  return { startDate: days[0].date, endDate: days[days.length - 1].date, levels }
}

function scheduleRefresh() {
  window.clearTimeout(timer)
  if (document.hidden || request) return
  const elapsed = Date.now() - Math.max(lastAttempt, synced.value?.checkedAt ?? 0)
  if (elapsed >= 0 && elapsed < refreshInterval) {
    timer = window.setTimeout(scheduleRefresh, refreshInterval - elapsed)
  } else {
    void refreshCalendar()
  }
}

async function refreshCalendar() {
  lastAttempt = Date.now()
  const controller = new AbortController()
  request = controller
  const timeout = window.setTimeout(() => controller.abort(), 10_000)
  try {
    const response = await fetch(source, { signal: controller.signal, credentials: 'omit' })
    if (!response.ok) return
    const updated = readCalendar(await response.json())
    if (!controller.signal.aborted && updated.endDate >= calendar.value.endDate) {
      synced.value = { calendar: updated, checkedAt: Date.now() }
    }
  } catch {
    // Keep the last valid calendar while the provider is unreachable.
  } finally {
    window.clearTimeout(timeout)
    if (request === controller) {
      request = undefined
      scheduleRefresh()
    }
  }
}

onMounted(() => {
  scheduleRefresh()
  document.addEventListener('visibilitychange', scheduleRefresh)
})
onBeforeUnmount(() => {
  document.removeEventListener('visibilitychange', scheduleRefresh)
  window.clearTimeout(timer)
  request?.abort()
  request = undefined
})

const monthName = new Intl.DateTimeFormat('en', { month: 'short', timeZone: 'UTC' })
const fullDate = new Intl.DateTimeFormat('id-ID', { dateStyle: 'medium', timeZone: 'UTC' })
const activity = ['Tidak ada kontribusi', 'Aktivitas rendah', 'Aktivitas sedang', 'Aktivitas tinggi', 'Aktivitas sangat tinggi']

const chart = computed(() => {
  const first = new Date(calendar.value.startDate + 'T00:00:00Z')
  const offset = first.getUTCDay()
  const months: { name: string; column: number }[] = []
  let activeDays = 0
  const days = Array.from(calendar.value.levels, (level, index) => {
    const date = new Date(first.getTime() + index * 86_400_000)
    const column = Math.floor((offset + index) / 7) + 1
    if (index === 0 || date.getUTCDate() === 1) {
      // A short first month can share its label space with the next month.
      if (months.length && column - months[months.length - 1]!.column < 3) months.pop()
      months.push({ name: monthName.format(date), column })
    }
    if (level !== '0') activeDays++
    return { level, title: `${fullDate.format(date)} · ${activity[Number(level)]}` }
  })
  const last = new Date(calendar.value.endDate + 'T00:00:00Z')
  const period = `${fullDate.format(first)} – ${fullDate.format(last)}`
  return {
    offset, days, months, period, weeks: Math.ceil((offset + days.length) / 7),
    summary: `${activeDays} hari dengan kontribusi GitHub, ${period}.`,
  }
})
</script>

<template>
  <section class="github-calendar" aria-label="Kontribusi GitHub">
    <header class="calendar-header">
      <a href="https://github.com/rakamiracle" target="_blank" rel="noopener noreferrer"
        aria-label="github.com/rakamiracle (buka di tab baru)">
        <svg class="github-mark" viewBox="0 0 24 24" width="17" height="17" aria-hidden="true">
          <use href="/social-icons.svg#github"/>
        </svg>
        github.com/rakamiracle
        <svg viewBox="0 0 16 16" width="11" height="11" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M4 12l8-8M5 4h7v7"/>
        </svg>
      </a>
      <div class="levels" lang="en" aria-hidden="true">
        Less <i v-for="level in 5" :key="level" :data-level="level - 1"/> More
      </div>
    </header>
    <div class="chart" :style="{ '--weeks': chart.weeks }">
      <div class="weekdays" lang="en" aria-hidden="true"><span>Mon</span><span>Wed</span><span>Fri</span></div>
      <div class="chart-scroll" tabindex="0" role="region" aria-label="Kalender kontribusi GitHub">
        <div class="timeline" role="img" :aria-label="chart.summary">
          <div class="months" lang="en" aria-hidden="true">
            <span v-for="month in chart.months" :key="month.column" :style="{ '--week': month.column }">{{ month.name }}</span>
          </div>
          <div class="cells" aria-hidden="true">
            <i v-for="(day, i) in chart.days" :key="i" :title="day.title" :data-level="day.level"
              :style="i === 0 ? { gridRowStart: chart.offset + 1 } : undefined"/>
          </div>
        </div>
      </div>
    </div>
    <p class="calendar-period">
      <span v-if="synced">Terakhir dicek <time :datetime="new Date(synced.checkedAt).toISOString()">{{ checkTime.format(synced.checkedAt) }} WIB</time></span>
      <span v-else>Salinan tersimpan</span>
      <span>{{ chart.period }}</span>
    </p>
  </section>
</template>

<style scoped>
.github-calendar {
  container-type: inline-size;
  min-width: 0;
  align-self: center;
  padding: clamp(.8rem, 1.6vw, 1.25rem);
  border: 1px solid #29333a;
  border-radius: .7rem;
  background: #10171b;
  color: #aebbc0;
  font: .68rem/1.4 var(--mono);
}
.calendar-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: .4rem .8rem;
  padding-bottom: .65rem;
  border-bottom: 1px solid #283137;
}
.calendar-header a {
  display: inline-flex;
  align-items: center;
  gap: .45rem;
  min-height: 2rem;
  color: #d5dfe0;
  font-size: clamp(.69rem, .95vw, .79rem);
  overflow-wrap: anywhere;
}
.calendar-header a:hover { color: #b2e1d3; }
@media (pointer: coarse) {
  .calendar-header a { min-height: 44px; }
}
.github-mark { flex: none; fill: currentColor; }
.levels { display: flex; align-items: center; gap: .2rem; color: #a7b4b9; font-size: .65rem; }
.levels i { width: .46rem; height: .46rem; }
[data-level] { display: block; border-radius: 2px; background: #293239; }
[data-level="1"] { background: #21594e; }
[data-level="2"] { background: #297e69; }
[data-level="3"] { background: #3aa382; }
[data-level="4"] { background: #82dab3; }

.chart {
  --gutter: 1.75rem;
  --month-height: 1.3rem;
  --pitch: max(9px, calc((100cqi - var(--gutter)) / var(--weeks)));
  display: grid;
  grid-template-columns: var(--gutter) minmax(0, 1fr);
  margin-top: .9rem;
  font-size: .625rem;
}
.chart-scroll {
  overflow-x: auto;
  overscroll-behavior-x: contain;
  scrollbar-width: thin;
  scrollbar-color: #495a60 transparent;
  /* Small screens open at the newest week. The timeline itself reads left to right. */
  direction: rtl;
}
.chart-scroll:focus-visible, .calendar-header a:focus-visible {
  outline: 2px solid #a8d9c9;
  outline-offset: 2px;
}
.timeline { width: calc(var(--weeks) * var(--pitch)); direction: ltr; }
.months { position: relative; height: var(--month-height); }
.months span {
  position: absolute;
  inset-inline-start: min(calc((var(--week) - 1) * var(--pitch)), calc(100% - 3ch));
}
.weekdays {
  display: grid;
  grid-template-rows: repeat(7, var(--pitch));
  align-items: center;
  padding-top: var(--month-height);
  font-size: .58rem;
  color: #9ca9af;
}
.weekdays span:nth-child(1) { grid-row: 2; }
.weekdays span:nth-child(2) { grid-row: 4; }
.weekdays span:nth-child(3) { grid-row: 6; }
.cells {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: var(--pitch);
  grid-template-rows: repeat(7, var(--pitch));
}
.cells i { margin: 0 2px 2px 0; }
.calendar-period { display: flex; justify-content: space-between; flex-wrap: wrap; gap: .2rem 1rem; margin: .6rem 0 0; color: #9ca9af; font-size: .64rem; }
.calendar-period > :last-child { margin-inline-start: auto; }
</style>
