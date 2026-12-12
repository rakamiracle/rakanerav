import { CalculationParameters, Coordinates, Madhab, PrayerTimes, Rounding } from 'adhan'

const minute = 60_000
const wibOffset = 7 * 60 * minute
const jakarta = new Coordinates(-6.17015, 106.831103) // Masjid Istiqlal, Jakarta Pusat
const parameters = new CalculationParameters('Other', 20, 18)
parameters.madhab = Madhab.Shafi
parameters.maghribAngle = 1
parameters.rounding = Rounding.Up
// Ephemeris Hisab Rukyat uses three minutes of ihtiyat for Dhuhr and two for the others.
parameters.adjustments = { fajr: 2, sunrise: 0, dhuhr: 3, asr: 2, maghrib: 2, isha: 2 }

const prayers = [
  ['fajr', 'Fajr'], ['dhuhr', 'Dhuhr'], ['asr', 'Asr'],
  ['maghrib', 'Maghrib'], ['isha', 'Isha'],
] as const

function scheduleFor(wibDate: Date, dayOffset = 0) {
  // Adhan reads the local calendar fields of its input and returns absolute instants.
  const date = new Date(wibDate.getUTCFullYear(), wibDate.getUTCMonth(), wibDate.getUTCDate() + dayOffset, 12)
  return new PrayerTimes(jakarta, date, parameters)
}

export function getJakartaPrayerState(now: Date) {
  const timestamp = now.getTime()
  const wibDate = new Date(timestamp + wibOffset)
  const today = scheduleFor(wibDate)
  for (const [key, name] of prayers) {
    const startsAt = today[key]
    const reminderEnds = startsAt.getTime() + minute
    if (timestamp >= reminderEnds) continue
    const isDue = timestamp >= startsAt.getTime()
    return { prayer: { name, startsAt }, isDue, nextChangeAt: isDue ? new Date(reminderEnds) : startsAt }
  }

  const [key, name] = prayers[0]
  const startsAt = scheduleFor(wibDate, 1)[key]
  return { prayer: { name, startsAt }, isDue: false, nextChangeAt: startsAt }
}
