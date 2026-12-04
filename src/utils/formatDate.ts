/**
 * Formats an ISO date (YYYY-MM-DD) as a short month and year in the given
 * locale: "Nov 2026" in English, "nov 2026" in Spanish.
 *
 * The date is read and formatted in UTC so it never shifts a day (or a month)
 * with the visitor's time zone.
 */
export function formatMonthYear(isoDate: string, locale: string): string {
  return new Intl.DateTimeFormat(locale, {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${isoDate}T00:00:00Z`))
}
