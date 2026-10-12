/**
 * Remembers the previous in-app path. Client-side navigations don't update
 * document.referrer, so the project inquiry uses this to attribute the page a visitor came
 * from. Holds pathnames only (no query strings, no personal data) and lives in memory.
 */
let current: string | null = null;
let previous: string | null = null;

export function recordPath(path: string) {
  if (path === current) return;
  previous = current;
  current = path;
}

/** The last page visited before `path` in this session, if any. */
export function pageBefore(path: string): string | null {
  return current !== null && current !== path ? current : previous;
}
