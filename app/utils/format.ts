/** "2026-11-18" -> "11.18.26" */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-')
  return `${m}.${d}.${y!.slice(2)}`
}

/** "event-01" style slug from a content stem like "events/event-01" */
export function eventSlug(stem: string): string {
  return stem.split('/').pop()!
}
