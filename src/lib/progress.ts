// Reader progress, stored only in this browser. No login, nothing sent anywhere.
// Every access is wrapped in try/catch: storage can be blocked or unavailable.

const COMPLETED_KEY = 'bys:completed';

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable: progress just won't be saved */
  }
}

export function getCompleted(): string[] {
  const value = read<unknown>(COMPLETED_KEY, []);
  return Array.isArray(value) ? value.filter((v) => typeof v === 'string') : [];
}

export function isCompleted(slug: string): boolean {
  return getCompleted().includes(slug);
}

export function setCompleted(slug: string, done: boolean) {
  const set = new Set(getCompleted());
  if (done) set.add(slug);
  else set.delete(slug);
  write(COMPLETED_KEY, [...set]);
}
