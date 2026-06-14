/**
 * Converts a library item title to a stable URL slug.
 * Handles ASCII, Vietnamese diacritics, and punctuation consistently.
 */
export function slugify(title: string): string {
  return title
    .normalize('NFD')                       // decompose accented chars
    .replace(/[̀-ͯ]/g, '')        // strip combining diacriticals
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')          // remove non-alphanum except spaces/hyphens
    .trim()
    .replace(/\s+/g, '-')                   // spaces → hyphens
    .replace(/-{2,}/g, '-');               // collapse repeated hyphens
}
