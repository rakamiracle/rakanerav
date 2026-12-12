<script setup lang="ts">
const props = defineProps<{
  calendar: { startDate: string; endDate: string; levels: string }
}>()

const monthName = new Intl.DateTimeFormat('en', { month: 'short', timeZone: 'UTC' })
const fullDate = new Intl.DateTimeFormat('id-ID', { dateStyle: 'medium', timeZone: 'UTC' })
const activity = ['Tidak ada kontribusi', 'Aktivitas rendah', 'Aktivitas sedang', 'Aktivitas tinggi', 'Aktivitas sangat tinggi']

const chart = computed(() => {
  const first = new Date(props.calendar.startDate + 'T00:00:00Z')
  const offset = first.getUTCDay()
  const months: { name: string; column: number }[] = []
  let activeDays = 0
  const days = Array.from(props.calendar.levels, (level, index) => {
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
  const last = new Date(props.calendar.endDate + 'T00:00:00Z')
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
    <p class="calendar-period">{{ chart.period }}</p>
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
.calendar-period { margin: .6rem 0 0; color: #9ca9af; font-size: .64rem; text-align: end; }
</style>
