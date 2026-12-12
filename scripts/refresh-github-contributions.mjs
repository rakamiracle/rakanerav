import { readFile, rename, writeFile } from 'node:fs/promises'

const source = 'https://github.com/users/rakamiracle/contributions'
const snapshot = new URL('../app/data/github-contributions.json', import.meta.url)
const saved = JSON.parse(await readFile(snapshot, 'utf8'))

// GitHub groups the cells by weekday in its HTML, rather than by date.
function parseCalendar(html) {
  const days = new Map()
  for (const [cell] of html.matchAll(/<td\b[^>]*>/gi)) {
    const date = cell.match(/\bdata-date="(\d{4}-\d{2}-\d{2})"/)?.[1]
    if (!date) continue
    const level = cell.match(/\bdata-level="([0-4])"/)?.[1]
    if (!level || days.has(date)) throw new Error('Invalid calendar cell')
    days.set(date, level)
  }

  const dates = [...days.keys()].sort()
  if (dates.length < 365 || dates.length > 372) throw new Error('Incomplete annual calendar')
  const firstDay = Date.parse(dates[0])
  for (const [index, date] of dates.entries()) {
    const expected = new Date(firstDay + index * 86_400_000).toISOString().slice(0, 10)
    if (date !== expected) throw new Error('Non-consecutive calendar dates')
  }
  return {
    startDate: dates[0],
    endDate: dates.at(-1),
    levels: dates.map(date => days.get(date)).join(''),
  }
}

let calendar
try {
  const response = await fetch(source, { signal: AbortSignal.timeout(6000) })
  if (!response.ok) throw new Error(`GitHub returned HTTP ${response.status}`)
  calendar = parseCalendar(await response.text())
  if (calendar.endDate < saved.endDate) throw new Error('GitHub returned an older snapshot')
} catch (error) {
  console.warn(`GitHub contributions: ${error.message}. Using snapshot through ${saved.endDate}.`)
  calendar = saved
}

if (calendar.endDate !== saved.endDate || calendar.levels !== saved.levels) {
  const temporary = new URL(`${snapshot.href}.${process.pid}.tmp`)
  await writeFile(temporary, JSON.stringify(calendar, null, 2) + '\n')
  await rename(temporary, snapshot)
}
