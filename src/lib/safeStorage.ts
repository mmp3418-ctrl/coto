/** Safe localStorage access — never throws in private mode / restricted hosts. */

export function safeGetItem(key: string): string | null {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null
    return window.localStorage.getItem(key)
  } catch {
    return null
  }
}

export function safeSetItem(key: string, value: string): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return
    window.localStorage.setItem(key, value)
  } catch {
    /* ignore quota / privacy errors */
  }
}

export function createSafeStorage(): Storage {
  const memory = new Map<string, string>()
  return {
    get length() {
      return memory.size
    },
    clear() {
      memory.clear()
    },
    getItem(key: string) {
      try {
        if (typeof window !== 'undefined' && window.localStorage) {
          return window.localStorage.getItem(key)
        }
      } catch {
        /* fall through */
      }
      return memory.get(key) ?? null
    },
    setItem(key: string, value: string) {
      memory.set(key, value)
      try {
        if (typeof window !== 'undefined' && window.localStorage) {
          window.localStorage.setItem(key, value)
        }
      } catch {
        /* memory-only fallback */
      }
    },
    removeItem(key: string) {
      memory.delete(key)
      try {
        if (typeof window !== 'undefined' && window.localStorage) {
          window.localStorage.removeItem(key)
        }
      } catch {
        /* ignore */
      }
    },
    key(index: number) {
      return Array.from(memory.keys())[index] ?? null
    },
  }
}
