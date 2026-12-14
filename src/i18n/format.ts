import { locale } from './language';
import { t } from './translate';

const oneDecimal = new Intl.NumberFormat(locale, {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});
const wholeNumber = new Intl.NumberFormat(locale, { maximumFractionDigits: 0 });
const percent = new Intl.NumberFormat(locale, { style: 'percent', maximumFractionDigits: 0 });
const clockTime = new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit' });

const WEEKDAY_KEYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'] as const;
const SECONDS_PER_HOUR = 3600;

/** 3.4 → "3°". Adding 0 turns -0 into 0, so -0.2 shows as "0°", not "-0°". */
export function formatTemperature(celsius: number): string {
  return `${wholeNumber.format(Math.round(celsius) + 0)}°`;
}

/** 2.94 → "2,9 l/m²" (1 mm of rain = 1 litre per square metre). */
export function formatRain(millimetres: number): string {
  return t('units.rain', { value: formatRainValue(millimetres) });
}

/** 2.94 → "2,9", for places where the unit is shown separately. */
export function formatRainValue(millimetres: number): string {
  return oneDecimal.format(millimetres);
}

/** 80 → "80 %". */
export function formatPercent(value: number): string {
  return percent.format(value / 100);
}

/** 1.14 → "1,1". */
export function formatUvIndex(uvIndex: number): string {
  return oneDecimal.format(uvIndex);
}

/** 10080 s → "2,8 h". */
export function formatHours(seconds: number): string {
  return t('units.hours', { value: oneDecimal.format(seconds / SECONDS_PER_HOUR) });
}

/** Local ISO time "2026-12-14T19:00" → "19:00". Read from the string to avoid time zone shifts. */
export function formatHour(localDateTime: string): string {
  return localDateTime.slice(11, 16);
}

/** Local ISO date "2026-12-15" → "Di". */
export function formatWeekday(localDate: string): string {
  const [year = 0, month = 1, day = 1] = localDate.split('-').map(Number);
  const weekday = new Date(Date.UTC(year, month - 1, day)).getUTCDay();
  return t(`weekdays.${WEEKDAY_KEYS[weekday] ?? 'sun'}`);
}

/** Timestamp in ms → device clock time, e.g. "10:24". */
export function formatClockTime(timestamp: number): string {
  return clockTime.format(timestamp);
}
