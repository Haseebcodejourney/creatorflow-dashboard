const PREFIX = 'creatorflow_'

export const STORAGE_KEYS = {
  posts: `${PREFIX}posts`,
  compliance: `${PREFIX}compliance`,
  profile: `${PREFIX}profile`,
  notifications: `${PREFIX}notifications`,
  platforms: `${PREFIX}platforms`,
  aiMessages: `${PREFIX}ai_messages`,
  messageThreads: `${PREFIX}message_threads`,
  fanNotes: `${PREFIX}fan_notes`,
} as const

export function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    if (raw) return JSON.parse(raw) as T
  } catch {
    /* ignore */
  }
  return fallback
}

export function saveToStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* ignore */
  }
}
